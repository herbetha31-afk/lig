require("dotenv").config();
const express = require("express");
const webpush = require("web-push");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(express.json({ limit: "2mb" }));
app.use(express.static(path.join(__dirname, "public")));

const DATA_FILE = path.join(__dirname, "data", "store.json");
fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });

function loadStore() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
    }
  } catch (e) {
    console.error("Failed to read store:", e);
  }
  return { subscriptions: {}, users: {} };
}

function saveStore(store) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(store, null, 2), "utf8");
}

// Configure Web Push VAPID
const VAPID_PUBLIC = process.env.VAPID_PUBLIC_KEY || "";
const VAPID_PRIVATE = process.env.VAPID_PRIVATE_KEY || "";
const VAPID_SUBJECT = process.env.VAPID_SUBJECT || "mailto:admin@lifeplanner.app";

const pushConfigured = Boolean(
  VAPID_PUBLIC &&
  VAPID_PRIVATE &&
  !VAPID_PUBLIC.includes("YOUR_") &&
  !VAPID_PRIVATE.includes("YOUR_")
);

if (pushConfigured) {
  webpush.setVapidDetails(VAPID_SUBJECT, VAPID_PUBLIC, VAPID_PRIVATE);
}

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, pushConfigured, aiConfigured: Boolean(process.env.GEMINI_API_KEY) });
});

app.get("/api/push/vapid-public-key", (_req, res) => {
  if (!pushConfigured) {
    return res.status(503).json({ error: "VAPID keys not configured on server" });
  }
  res.json({ publicKey: VAPID_PUBLIC });
});

app.post("/api/push/subscribe", (req, res) => {
  const { clientId, subscription, language, timezone } = req.body || {};
  if (!clientId || !subscription || !subscription.endpoint) {
    return res.status(400).json({ error: "Missing clientId or subscription" });
  }
  const store = loadStore();
  store.subscriptions[clientId] = {
    subscription,
    language: language === "ar" ? "ar" : "ru",
    timezone: timezone || "UTC",
    updatedAt: new Date().toISOString(),
  };
  saveStore(store);
  res.json({ ok: true });
});

app.post("/api/push/test", async (req, res) => {
  if (!pushConfigured) {
    return res.status(503).json({ error: "VAPID keys not configured on server" });
  }
  const { clientId, language } = req.body || {};
  const store = loadStore();
  const subRecord = store.subscriptions[clientId];
  if (!subRecord) {
    return res.status(404).json({ error: "No push subscription found for this device" });
  }
  const isAr = (language || subRecord.language) === "ar";
  const payload = JSON.stringify({
    title: isAr ? "اختبار إشعارات LIFE PLANNER" : "Тест уведомлений LIFE PLANNER",
    body: isAr ? "الإشعارات الخلفية تعمل بنجاح!" : "Фоновые уведомления работают отлично!",
    type: "test",
    language: isAr ? "ar" : "ru",
  });
  try {
    await webpush.sendNotification(subRecord.subscription, payload);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Sync tasks, habits, alarms, and settings from client
app.post("/api/sync", (req, res) => {
  const { clientId, tasks, habits, alarms, settings } = req.body || {};
  if (!clientId) return res.status(400).json({ error: "Missing clientId" });

  const store = loadStore();
  const prev = store.users[clientId] || {};
  store.users[clientId] = {
    tasks: Array.isArray(tasks) ? tasks : (prev.tasks || []),
    habits: Array.isArray(habits) ? habits : (prev.habits || []),
    alarms: Array.isArray(alarms) ? alarms : (prev.alarms || []),
    settings: settings || prev.settings || {},
    sentLog: prev.sentLog || {},
    updatedAt: new Date().toISOString(),
  };
  saveStore(store);
  res.json({ ok: true, syncedAt: store.users[clientId].updatedAt });
});

// Handle notification action clicks from Service Worker (complete / snooze)
app.post("/api/tasks/:id/complete", (req, res) => {
  const { clientId } = req.body || {};
  const taskId = req.params.id;
  const store = loadStore();
  const user = store.users[clientId];
  if (user && Array.isArray(user.tasks)) {
    const task = user.tasks.find((t) => t.id === taskId);
    if (task) {
      task.isCompleted = true;
      task.completedAt = new Date().toISOString();
      task.updatedAt = new Date().toISOString();
      saveStore(store);
    }
  }
  res.json({ ok: true });
});

app.post("/api/tasks/:id/snooze", (req, res) => {
  const { clientId, minutes = 10 } = req.body || {};
  const taskId = req.params.id;
  const store = loadStore();
  const user = store.users[clientId];
  if (user && Array.isArray(user.tasks)) {
    const task = user.tasks.find((t) => t.id === taskId);
    if (task) {
      const next = new Date(Date.now() + minutes * 60 * 1000);
      task.snoozedUntil = next.toISOString();
      if (user.sentLog) delete user.sentLog[`task_${task.id}`];
      saveStore(store);
    }
  }
  res.json({ ok: true });
});

// Secure AI Personal Assistant endpoint
app.post("/api/ai", async (req, res) => {
  const geminiKey = process.env.GEMINI_API_KEY;
  if (!geminiKey || geminiKey.includes("YOUR_")) {
    return res.status(503).json({ error: "GEMINI_API_KEY is not configured on the server" });
  }

  const { message, language, currentDatetimeISO, timezone, tasks = [], habits = [] } = req.body || {};
  if (!message) return res.status(400).json({ error: "Message is required" });

  const langRule = language === "ar"
    ? "Respond strictly in Arabic (العربية). Never mix Russian or English prose."
    : "Respond strictly in Russian (Русский). Never mix Arabic or English prose.";

  const systemPrompt = `You are LIFE PLANNER AI, an expert personal productivity coach and schedule architect.
${langRule}
Current local datetime: ${currentDatetimeISO || new Date().toISOString()} (Timezone: ${timezone || "UTC"}).
Existing tasks: ${JSON.stringify(tasks.slice(0, 30))}
Active habits: ${JSON.stringify(habits.slice(0, 20))}

Analyze the schedule, detect conflicts, suggest breaks and sleep windows, and if the user asks to plan tasks in natural language, return structured tasks in proposed_tasks.
Return ONLY valid JSON:
{
  "reply": "Helpful answer in user's language",
  "proposed_tasks": [
    {
      "title": "Task title",
      "description": "Short note",
      "date_iso": "YYYY-MM-DD",
      "time_24": "HH:mm",
      "duration_minutes": 60,
      "priority": "low|medium|high|urgent",
      "category": "work|study|health|personal|finance",
      "reminder_minutes": 15
    }
  ]
}`;

  try {
    const resp = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${geminiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents: [{ role: "user", parts: [{ text: message }] }],
          generationConfig: { responseMimeType: "application/json", temperature: 0.3 },
        }),
      }
    );

    if (!resp.ok) {
      const errText = await resp.text();
      return res.status(502).json({ error: errText });
    }
    const data = await resp.json();
    const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
    const parsed = JSON.parse(raw);
    res.json({
      reply: parsed.reply || "",
      proposed_tasks: Array.isArray(parsed.proposed_tasks) ? parsed.proposed_tasks : [],
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Background Push Scheduler (runs every 30 seconds)
async function runPushScheduler() {
  if (!pushConfigured) return;
  const store = loadStore();
  const now = Date.now();
  let changed = false;

  for (const [clientId, subRecord] of Object.entries(store.subscriptions)) {
    const user = store.users[clientId];
    if (!user) continue;
    user.sentLog = user.sentLog || {};
    const lang = user.settings?.language || subRecord.language || "ru";
    const isAr = lang === "ar";
    if (user.settings?.notificationsEnabled === false) continue;

    // 1. Task reminders
    for (const task of user.tasks || []) {
      if (task.isCompleted || task.reminderMinutes == null) continue;
      const key = `task_${task.id}`;
      if (user.sentLog[key]) continue;

      const triggerTime = task.snoozedUntil
        ? new Date(task.snoozedUntil).getTime()
        : new Date(task.scheduledISO).getTime() - task.reminderMinutes * 60 * 1000;

      if (triggerTime <= now && now - triggerTime < 5 * 60 * 1000) {
        const payload = JSON.stringify({
          title: isAr ? "تذكير بمهمة" : "Напоминание о задаче",
          body: task.title,
          type: "task",
          taskId: task.id,
          clientId,
          language: lang,
        });
        try {
          await webpush.sendNotification(subRecord.subscription, payload);
          user.sentLog[key] = new Date().toISOString();
          changed = true;
        } catch (e) {
          console.error("Push error:", e.message);
        }
      }
    }

    // 2. Wake-up alarms (checked by HH:mm in user's timezone)
    const tz = subRecord.timezone || "UTC";
    const localNow = new Date(new Date().toLocaleString("en-US", { timeZone: tz }));
    const hhmm = `${String(localNow.getHours()).padStart(2, "0")}:${String(localNow.getMinutes()).padStart(2, "0")}`;
    const todayKey = localNow.toISOString().slice(0, 10);
    const weekday = localNow.getDay(); // 0=Sun..6=Sat

    for (const alarm of user.alarms || []) {
      if (!alarm.isEnabled) continue;
      if (alarm.repeatDays?.length && !alarm.repeatDays.includes(weekday)) continue;
      const alarmKey = `alarm_${alarm.id}_${todayKey}_${hhmm}`;
      if (alarm.time === hhmm && !user.sentLog[alarmKey]) {
        const payload = JSON.stringify({
          title: isAr ? "منبه — LIFE PLANNER" : "Будильник — LIFE PLANNER",
          body: alarm.label || (isAr ? "حان وقت الاستيقاظ!" : "Пора просыпаться!"),
          type: "alarm",
          alarmId: alarm.id,
          clientId,
          language: lang,
        });
        try {
          await webpush.sendNotification(subRecord.subscription, payload);
          user.sentLog[alarmKey] = new Date().toISOString();
          changed = true;
        } catch (e) {
          console.error("Alarm push error:", e.message);
        }
      }
    }
  }

  if (changed) saveStore(store);
}

setInterval(runPushScheduler, 30_000);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`LIFE PLANNER PWA running on http://localhost:${PORT}`);
});
