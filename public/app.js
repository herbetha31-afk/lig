/* LIFE PLANNER PWA — Complete Offline-First + Web Push + RU/AR RTL */

const I18N = {
  ru: {
    tab_dashboard: "Главная",
    tab_calendar: "Календарь",
    tab_habits: "Привычки",
    tab_ai: "ИИ",
    tab_settings: "Настройки",
    greeting_morning: "Доброе утро",
    greeting_afternoon: "Добрый день",
    greeting_evening: "Добрый вечер",
    greeting_night: "Доброй ночи",
    daily_progress: "Прогресс за день",
    completed: "Выполнено",
    remaining: "Осталось",
    today_schedule: "Расписание на сегодня",
    no_tasks_today: "На сегодня задач пока нет",
    daily_habits: "Ежедневные привычки",
    upcoming_tasks: "Предстоящие задачи",
    no_upcoming: "Предстоящих задач нет",
    new_task: "Новая задача",
    edit_task: "Редактировать задачу",
    title_lbl: "Название",
    desc_lbl: "Описание",
    date_time_lbl: "Дата и время",
    priority_lbl: "Приоритет",
    category_lbl: "Категория",
    recurrence_lbl: "Повтор",
    reminder_lbl: "Напоминание",
    notes_lbl: "Заметки",
    save: "Сохранить",
    cancel: "Отмена",
    delete: "Удалить",
    p_low: "Низкий",
    p_medium: "Средний",
    p_high: "Высокий",
    p_urgent: "Срочный",
    c_work: "Работа",
    c_study: "Учёба",
    c_health: "Здоровье",
    c_personal: "Личное",
    c_finance: "Финансы",
    r_none: "Не повторять",
    r_daily: "Ежедневно",
    r_weekly: "Еженедельно",
    r_monthly: "Ежемесячно",
    rem_none: "Без напоминания",
    rem_min: "За %d мин",
    cal_daily: "День",
    cal_weekly: "Неделя",
    cal_monthly: "Месяц",
    cal_today: "Сегодня",
    habits_empty: "Добавьте свои первые привычки",
    habits_starter: "Добавить базовые привычки",
    streak_days: "Серия: %d дн.",
    new_habit: "Новая привычка",
    habit_title_ph: "Название привычки",
    stats_title: "Статистика",
    stats_productivity: "Продуктивность",
    stats_longest_streak: "Рекорд серии",
    stats_unfinished: "Не завершено",
    alarms_title: "Будильники",
    new_alarm: "Новый будильник",
    alarm_label_ph: "Название (например, Подъём)",
    ai_welcome: "Опишите свой день своими словами, и я составлю реалистичное расписание с перерывами и сном.",
    ai_ph: "Например: учиться 2 часа, университет в 10:00, работа с 21:00 до 06:00...",
    ai_send: "Отправить",
    ai_apply: "Добавить в расписание",
    ai_applied: "Добавлено!",
    settings_lang: "Язык интерфейса",
    settings_theme: "Тема оформления",
    theme_dark: "Тёмная (золото и чёрный)",
    theme_light: "Светлая",
    settings_push: "Фоновые Push-уведомления (iPhone)",
    enable_push: "Включить Push-уведомления",
    test_push: "Отправить тестовое уведомление",
    push_enabled_msg: "Push-уведомления активны!",
    push_ios_hint: "На iPhone откройте сайт в Safari → «Поделиться» → «На экран Домой», затем запустите с рабочего стола и нажмите кнопку выше.",
    settings_backup: "Резервная копия",
    export_json: "Экспорт JSON",
    import_json: "Импорт JSON",
    starter_water: "Пить воду",
    starter_study: "Учиться 30 минут",
    starter_exercise: "Тренировка",
    starter_read: "Читать книгу",
    starter_sleep: "Сон вовремя"
  },
  ar: {
    tab_dashboard: "الرئيسية",
    tab_calendar: "التقويم",
    tab_habits: "العادات",
    tab_ai: "المساعد",
    tab_settings: "الإعدادات",
    greeting_morning: "صباح الخير",
    greeting_afternoon: "مساء الخير",
    greeting_evening: "مساء النور",
    greeting_night: "ليلة سعيدة",
    daily_progress: "الإنجاز اليومي",
    completed: "المكتملة",
    remaining: "المتبقية",
    today_schedule: "جدول اليوم",
    no_tasks_today: "لا توجد مهام لليوم بعد",
    daily_habits: "العادات اليومية",
    upcoming_tasks: "المهام القادمة",
    no_upcoming: "لا توجد مهام قادمة",
    new_task: "مهمة جديدة",
    edit_task: "تعديل المهمة",
    title_lbl: "العنوان",
    desc_lbl: "الوصف",
    date_time_lbl: "التاريخ والوقت",
    priority_lbl: "الأولوية",
    category_lbl: "الفئة",
    recurrence_lbl: "التكرار",
    reminder_lbl: "التذكير",
    notes_lbl: "ملاحظات",
    save: "حفظ",
    cancel: "إلغاء",
    delete: "حذف",
    p_low: "منخفضة",
    p_medium: "متوسطة",
    p_high: "عالية",
    p_urgent: "عاجلة",
    c_work: "العمل",
    c_study: "الدراسة",
    c_health: "الصحة",
    c_personal: "شخصي",
    c_finance: "المالية",
    r_none: "بدون تكرار",
    r_daily: "يومياً",
    r_weekly: "أسبوعياً",
    r_monthly: "شهرياً",
    rem_none: "بدون تذكير",
    rem_min: "قبل %d دقيقة",
    cal_daily: "يومي",
    cal_weekly: "أسبوعي",
    cal_monthly: "شهري",
    cal_today: "اليوم",
    habits_empty: "أضف عاداتك اليومية الأولى",
    habits_starter: "إضافة العادات الأساسية",
    streak_days: "السلسلة: %d يوم",
    new_habit: "عادة جديدة",
    habit_title_ph: "اسم العادة",
    stats_title: "الإحصائيات",
    stats_productivity: "الإنتاجية",
    stats_longest_streak: "أطول سلسلة",
    stats_unfinished: "غير مكتملة",
    alarms_title: "المنبهات",
    new_alarm: "منبه جديد",
    alarm_label_ph: "التسمية (مثال: الاستيقاظ)",
    ai_welcome: "صف يومك بكلماتك وسأقوم بترتيب جدول واقعي مع فترات راحة ونوم.",
    ai_ph: "مثال: أحتاج للدراسة ساعتين، والجامعة الساعة 10:00، والعمل من 21:00 إلى 06:00...",
    ai_send: "إرسال",
    ai_apply: "إضافة إلى الجدول",
    ai_applied: "تمت الإضافة!",
    settings_lang: "لغة التطبيق",
    settings_theme: "المظهر",
    theme_dark: "داكن (أسود وذهبي)",
    theme_light: "فاتح",
    settings_push: "التنبيهات الخلفية (iPhone)",
    enable_push: "تفعيل الإشعارات",
    test_push: "إرسال إشعار تجريبي",
    push_enabled_msg: "الإشعارات الخلفية مفعّلة!",
    push_ios_hint: "على آيفون: افتح الموقع في Safari ← زر المشاركة ← إضافة إلى الشاشة الرئيسية، ثم افتحه من أيقونة الشاشة الرئيسية واضغط زر التفعيل.",
    settings_backup: "النسخ الاحتياطي",
    export_json: "تصدير JSON",
    import_json: "استيراد JSON",
    starter_water: "شرب الماء",
    starter_study: "الدراسة ٣٠ دقيقة",
    starter_exercise: "ممارسة الرياضة",
    starter_read: "قراءة كتاب",
    starter_sleep: "النوم في الوقت المحدد"
  }
};

const PRIORITY_COLORS = { low: "#8C867A", medium: "#D4AF65", high: "#E5983B", urgent: "#E05A5A" };

const State = {
  clientId: localStorage.getItem("lp_client_id") || (() => {
    const id = crypto.randomUUID ? crypto.randomUUID() : `lp_${Date.now()}`;
    localStorage.setItem("lp_client_id", id);
    return id;
  })(),
  tab: "dashboard",
  calMode: "daily",
  selectedDate: new Date().toISOString().slice(0, 10),
  tasks: JSON.parse(localStorage.getItem("lp_tasks") || "[]"),
  habits: JSON.parse(localStorage.getItem("lp_habits") || "[]"),
  alarms: JSON.parse(localStorage.getItem("lp_alarms") || "[]"),
  messages: [],
  settings: Object.assign(
    { language: "ru", theme: "dark", notificationsEnabled: true, defaultReminder: 15 },
    JSON.parse(localStorage.getItem("lp_settings") || "{}")
  ),
};

function t(key, ...args) {
  const dict = I18N[State.settings.language] || I18N.ru;
  let str = dict[key] || key;
  args.forEach((a) => { str = str.replace("%d", a); });
  return str;
}

function saveAll() {
  localStorage.setItem("lp_tasks", JSON.stringify(State.tasks));
  localStorage.setItem("lp_habits", JSON.stringify(State.habits));
  localStorage.setItem("lp_alarms", JSON.stringify(State.alarms));
  localStorage.setItem("lp_settings", JSON.stringify(State.settings));
  syncWithServer();
}

async function syncWithServer() {
  try {
    await fetch("/api/sync", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        clientId: State.clientId,
        tasks: State.tasks,
        habits: State.habits,
        alarms: State.alarms,
        settings: State.settings,
      }),
    });
  } catch {
    // Offline: persisted locally in localStorage
  }
}

function applyLocaleAndTheme() {
  const isAr = State.settings.language === "ar";
  document.documentElement.lang = isAr ? "ar" : "ru";
  document.documentElement.dir = isAr ? "rtl" : "ltr";
  document.body.classList.toggle("theme-light", State.settings.theme === "light");
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
}

function formatTodayHeader() {
  const locale = State.settings.language === "ar" ? "ar-SA" : "ru-RU";
  document.getElementById("header-date").textContent = new Date().toLocaleDateString(locale, {
    weekday: "long", day: "numeric", month: "long",
  });
  const h = new Date().getHours();
  const gKey = h < 12 ? "greeting_morning" : h < 17 ? "greeting_afternoon" : h < 22 ? "greeting_evening" : "greeting_night";
  document.getElementById("header-title").textContent = t(gKey);
}

function render() {
  applyLocaleAndTheme();
  formatTodayHeader();

  document.querySelectorAll(".tab-item").forEach((b) => {
    b.classList.toggle("active", b.dataset.tab === State.tab);
  });

  const main = document.getElementById("main-content");
  if (State.tab === "dashboard") renderDashboard(main);
  else if (State.tab === "calendar") renderCalendar(main);
  else if (State.tab === "habits") renderHabits(main);
  else if (State.tab === "ai") renderAI(main);
  else if (State.tab === "settings") renderSettings(main);
}

function renderDashboard(el) {
  const todayStr = new Date().toISOString().slice(0, 10);
  const todayTasks = State.tasks.filter((x) => x.scheduledISO.slice(0, 10) === todayStr)
    .sort((a, b) => a.scheduledISO.localeCompare(b.scheduledISO));
  const done = todayTasks.filter((x) => x.isCompleted).length;
  const rem = todayTasks.length - done;
  const pct = todayTasks.length ? Math.round((done / todayTasks.length) * 100) : 0;
  const r = 36, c = 2 * Math.PI * r, offset = c - (pct / 100) * c;

  const upcoming = State.tasks.filter((x) => !x.isCompleted && x.scheduledISO.slice(0, 10) > todayStr)
    .sort((a, b) => a.scheduledISO.localeCompare(b.scheduledISO)).slice(0, 5);

  el.innerHTML = `
    <div class="card progress-card">
      <div class="ring-wrap">
        <svg width="86" height="86" viewBox="0 0 86 86">
          <circle cx="43" cy="43" r="${r}" stroke="rgba(212,175,101,0.2)" stroke-width="8" fill="none"/>
          <circle cx="43" cy="43" r="${r}" stroke="#D4AF65" stroke-width="8" fill="none"
            stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${offset}"
            transform="rotate(-90 43 43)"/>
        </svg>
        <div class="ring-label">${pct}%</div>
      </div>
      <div>
        <div class="card-title">${t("daily_progress")}</div>
        <div class="stats-mini">
          <div><div class="stat-num" style="color:var(--success)">${done}</div><div class="stat-lbl">${t("completed")}</div></div>
          <div><div class="stat-num" style="color:var(--gold-light)">${rem}</div><div class="stat-lbl">${t("remaining")}</div></div>
        </div>
      </div>
    </div>

    <div>
      <div class="card-title">${t("today_schedule")}</div>
      ${todayTasks.length ? todayTasks.map(taskRowHTML).join("") : `<div class="card" style="color:var(--text-muted)">${t("no_tasks_today")}</div>`}
    </div>

    <div>
      <div class="card-title">${t("daily_habits")}</div>
      ${State.habits.length ? `<div class="habits-scroll">${State.habits.map((h) => {
        const isDone = (h.logs || []).includes(todayStr);
        return `<button class="habit-pill ${isDone ? "done" : ""}" onclick="toggleHabit('${h.id}','${todayStr}')">
          <div style="font-size:12px;margin-bottom:6px">${calcStreak(h)} 🔥</div>
          <div style="font-weight:600;font-size:14px">${h.titleKey ? t(h.titleKey) : escapeHTML(h.title)}</div>
        </button>`;
      }).join("")}</div>` : `<div class="card" style="color:var(--text-muted)">${t("habits_empty")}</div>`}
    </div>

    <div>
      <div class="card-title">${t("upcoming_tasks")}</div>
      ${upcoming.length ? upcoming.map(taskRowHTML).join("") : `<div class="card" style="color:var(--text-muted)">${t("no_upcoming")}</div>`}
    </div>
  `;
}

function taskRowHTML(task) {
  const timeStr = task.scheduledISO.slice(11, 16);
  const dateStr = task.scheduledISO.slice(0, 10);
  return `
    <div class="task-item">
      <button class="check-btn ${task.isCompleted ? "done" : ""}" onclick="toggleTask('${task.id}')">${task.isCompleted ? "✓" : ""}</button>
      <div style="flex:1;cursor:pointer" onclick="openTaskModal('${task.id}')">
        <div class="task-title ${task.isCompleted ? "done" : ""}">${escapeHTML(task.title)}</div>
        <div class="task-meta">${dateStr} • ${timeStr} • ${t("c_" + (task.category || "work"))}</div>
      </div>
      <div class="priority-dot" style="background:${PRIORITY_COLORS[task.priority] || "#D4AF65"}"></div>
    </div>
  `;
}

function renderCalendar(el) {
  const dayTasks = State.tasks.filter((x) => x.scheduledISO.slice(0, 10) === State.selectedDate)
    .sort((a, b) => a.scheduledISO.localeCompare(b.scheduledISO));
  const selDateObj = new Date(State.selectedDate + "T12:00:00");
  const year = selDateObj.getFullYear(), month = selDateObj.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const todayStr = new Date().toISOString().slice(0, 10);

  let gridHTML = "";
  if (State.calMode === "monthly") {
    const cells = [];
    for (let d = 1; d <= daysInMonth; d++) {
      const ds = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      const has = State.tasks.some((x) => x.scheduledISO.slice(0, 10) === ds);
      cells.push(`<div class="cal-day ${ds === State.selectedDate ? "selected" : ""} ${ds === todayStr ? "today" : ""}" onclick="selectCalDate('${ds}')">${d}${has ? '<div class="badge-dot"></div>' : ""}</div>`);
    }
    gridHTML = `<div class="card"><div class="cal-grid">${cells.join("")}</div></div>`;
  } else if (State.calMode === "weekly") {
    const cells = [];
    for (let i = -3; i <= 3; i++) {
      const dt = new Date(selDateObj);
      dt.setDate(dt.getDate() + i);
      const ds = dt.toISOString().slice(0, 10);
      cells.push(`<div class="cal-day ${ds === State.selectedDate ? "selected" : ""}" onclick="selectCalDate('${ds}')">${dt.getDate()}</div>`);
    }
    gridHTML = `<div class="card"><div class="cal-grid">${cells.join("")}</div></div>`;
  }

  el.innerHTML = `
    <div class="segmented">
      <button class="${State.calMode === "daily" ? "active" : ""}" onclick="setCalMode('daily')">${t("cal_daily")}</button>
      <button class="${State.calMode === "weekly" ? "active" : ""}" onclick="setCalMode('weekly')">${t("cal_weekly")}</button>
      <button class="${State.calMode === "monthly" ? "active" : ""}" onclick="setCalMode('monthly')">${t("cal_monthly")}</button>
    </div>
    <div class="row-between">
      <input type="date" value="${State.selectedDate}" onchange="selectCalDate(this.value)" style="max-width:170px" />
      <button class="btn-outline" onclick="selectCalDate('${todayStr}')">${t("cal_today")}</button>
    </div>
    ${gridHTML}
    <div>${dayTasks.length ? dayTasks.map(taskRowHTML).join("") : `<div class="card" style="color:var(--text-muted)">${t("no_tasks_today")}</div>`}</div>
  `;
}

function renderHabits(el) {
  const todayStr = new Date().toISOString().slice(0, 10);
  if (!State.habits.length) {
    el.innerHTML = `
      <div class="card" style="text-align:center">
        <p>${t("habits_empty")}</p>
        <button class="btn-gold" onclick="addStarterHabits()">${t("habits_starter")}</button>
      </div>`;
    return;
  }
  el.innerHTML = `
    <button class="btn-gold" onclick="openHabitModal()">+ ${t("new_habit")}</button>
    ${State.habits.map((h) => {
      const done = (h.logs || []).includes(todayStr);
      return `
        <div class="card row-between">
          <div style="display:flex;align-items:center;gap:12px">
            <button class="check-btn ${done ? "done" : ""}" onclick="toggleHabit('${h.id}','${todayStr}')">${done ? "✓" : ""}</button>
            <div>
              <div style="font-weight:600">${h.titleKey ? t(h.titleKey) : escapeHTML(h.title)}</div>
              <div class="task-meta">${t("streak_days", calcStreak(h))}</div>
            </div>
          </div>
          <button class="btn-outline" onclick="deleteHabit('${h.id}')">🗑</button>
        </div>
      `;
    }).join("")}
  `;
}

function renderAI(el) {
  el.innerHTML = `
    <div class="card" style="color:var(--text-muted);font-size:13px">${t("ai_welcome")}</div>
    <div id="chat-log" style="display:flex;flex-direction:column;gap:6px">
      ${State.messages.map((m, idx) => `
        <div class="chat-bubble ${m.isUser ? "chat-user" : "chat-ai"}">
          <div>${escapeHTML(m.text)}</div>
          ${m.proposedTasks?.length ? `
            <div style="margin-top:10px;border-top:1px solid var(--border);padding-top:8px">
              ${m.proposedTasks.map((pt) => `<div style="font-size:12px;margin-bottom:4px">• ${escapeHTML(pt.title)} (${pt.date_iso} ${pt.time_24})</div>`).join("")}
              <button class="btn-gold" style="margin-top:6px" onclick="applyAIPlan(${idx})" ${m.applied ? "disabled" : ""}>
                ${m.applied ? t("ai_applied") : t("ai_apply")}
              </button>
            </div>` : ""}
        </div>
      `).join("")}
    </div>
    <div class="card">
      <textarea id="ai-input" rows="3" placeholder="${t("ai_ph")}"></textarea>
      <button class="btn-gold" style="margin-top:8px" onclick="sendAIPrompt()">${t("ai_send")}</button>
    </div>
  `;
}

function renderSettings(el) {
  el.innerHTML = `
    <div class="card">
      <div class="form-group">
        <label>${t("settings_lang")}</label>
        <select onchange="changeLanguage(this.value)">
          <option value="ru" ${State.settings.language === "ru" ? "selected" : ""}>🇷🇺 Русский</option>
          <option value="ar" ${State.settings.language === "ar" ? "selected" : ""}>🇸🇦 العربية</option>
        </select>
      </div>
      <div class="form-group">
        <label>${t("settings_theme")}</label>
        <select onchange="changeTheme(this.value)">
          <option value="dark" ${State.settings.theme === "dark" ? "selected" : ""}>${t("theme_dark")}</option>
          <option value="light" ${State.settings.theme === "light" ? "selected" : ""}>${t("theme_light")}</option>
        </select>
      </div>
    </div>

    <div class="card">
      <div class="card-title">${t("settings_push")}</div>
      <p style="font-size:12px;color:var(--text-muted);margin-top:0">${t("push_ios_hint")}</p>
      <div style="display:flex;flex-direction:column;gap:8px">
        <button class="btn-gold" onclick="enableWebPush()">${t("enable_push")}</button>
        <button class="btn-outline" onclick="sendTestPush()">${t("test_push")}</button>
      </div>
      <div id="push-status" style="font-size:12px;color:var(--gold-light);margin-top:8px"></div>
    </div>

    <div class="card">
      <div class="card-title">${t("settings_backup")}</div>
      <div style="display:flex;gap:8px">
        <button class="btn-outline" style="flex:1" onclick="exportBackup()">${t("export_json")}</button>
        <label class="btn-outline" style="flex:1;text-align:center;cursor:pointer">
          ${t("import_json")}
          <input type="file" accept="application/json" style="display:none" onchange="importBackup(event)" />
        </label>
      </div>
    </div>
  `;
}

// Actions & Modals
window.openTaskModal = (taskId = null) => {
  const existing = taskId ? State.tasks.find((x) => x.id === taskId) : null;
  const defaultISO = existing ? existing.scheduledISO.slice(0, 16) : `${State.selectedDate}T10:00`;
  const sheet = document.getElementById("modal-sheet");
  sheet.innerHTML = `
    <div class="card-title">${existing ? t("edit_task") : t("new_task")}</div>
    <div class="form-group"><label>${t("title_lbl")}</label><input id="t-title" value="${escapeHTML(existing?.title || "")}" /></div>
    <div class="form-group"><label>${t("date_time_lbl")}</label><input id="t-dt" type="datetime-local" value="${defaultISO}" /></div>
    <div class="form-group"><label>${t("priority_lbl")}</label>
      <select id="t-prio">
        ${["low","medium","high","urgent"].map((p) => `<option value="${p}" ${(existing?.priority || "medium") === p ? "selected" : ""}>${t("p_" + p)}</option>`).join("")}
      </select>
    </div>
    <div class="form-group"><label>${t("category_lbl")}</label>
      <select id="t-cat">
        ${["work","study","health","personal","finance"].map((c) => `<option value="${c}" ${(existing?.category || "work") === c ? "selected" : ""}>${t("c_" + c)}</option>`).join("")}
      </select>
    </div>
    <div class="form-group"><label>${t("reminder_lbl")}</label>
      <select id="t-rem">
        <option value="">${t("rem_none")}</option>
        ${[5,10,15,30,60].map((m) => `<option value="${m}" ${existing?.reminderMinutes == m ? "selected" : ""}>${t("rem_min", m)}</option>`).join("")}
      </select>
    </div>
    <div style="display:flex;gap:8px;margin-top:10px">
      <button class="btn-outline" style="flex:1" onclick="closeModal()">${t("cancel")}</button>
      ${existing ? `<button class="btn-outline" style="color:var(--danger)" onclick="deleteTask('${existing.id}')">${t("delete")}</button>` : ""}
      <button class="btn-gold" style="flex:1" onclick="saveTask('${existing?.id || ""}')">${t("save")}</button>
    </div>
  `;
  document.getElementById("modal-backdrop").classList.remove("hidden");
};

window.saveTask = (id) => {
  const title = document.getElementById("t-title").value.trim();
  if (!title) return;
  const dt = document.getElementById("t-dt").value;
  const priority = document.getElementById("t-prio").value;
  const category = document.getElementById("t-cat").value;
  const remVal = document.getElementById("t-rem").value;
  const reminderMinutes = remVal === "" ? null : Number(remVal);

  if (id) {
    const task = State.tasks.find((x) => x.id === id);
    if (task) Object.assign(task, { title, scheduledISO: new Date(dt).toISOString(), priority, category, reminderMinutes });
  } else {
    State.tasks.push({
      id: crypto.randomUUID ? crypto.randomUUID() : `t_${Date.now()}`,
      title,
      scheduledISO: new Date(dt).toISOString(),
      priority,
      category,
      reminderMinutes,
      isCompleted: false,
    });
  }
  saveAll();
  closeModal();
  render();
};

window.deleteTask = (id) => {
  State.tasks = State.tasks.filter((x) => x.id !== id);
  saveAll();
  closeModal();
  render();
};

window.toggleTask = (id) => {
  const task = State.tasks.find((x) => x.id === id);
  if (task) {
    task.isCompleted = !task.isCompleted;
    saveAll();
    render();
  }
};

window.openHabitModal = () => {
  const sheet = document.getElementById("modal-sheet");
  sheet.innerHTML = `
    <div class="card-title">${t("new_habit")}</div>
    <div class="form-group"><input id="h-title" placeholder="${t("habit_title_ph")}" /></div>
    <div style="display:flex;gap:8px">
      <button class="btn-outline" style="flex:1" onclick="closeModal()">${t("cancel")}</button>
      <button class="btn-gold" style="flex:1" onclick="saveHabit()">${t("save")}</button>
    </div>
  `;
  document.getElementById("modal-backdrop").classList.remove("hidden");
};

window.saveHabit = () => {
  const title = document.getElementById("h-title").value.trim();
  if (!title) return;
  State.habits.push({ id: `h_${Date.now()}`, title, logs: [] });
  saveAll();
  closeModal();
  render();
};

window.deleteHabit = (id) => {
  State.habits = State.habits.filter((x) => x.id !== id);
  saveAll();
  render();
};

window.addStarterHabits = () => {
  ["starter_water", "starter_study", "starter_exercise", "starter_read", "starter_sleep"].forEach((key, i) => {
    State.habits.push({ id: `h_s_${i}_${Date.now()}`, titleKey: key, logs: [] });
  });
  saveAll();
  render();
};

window.toggleHabit = (id, dayStr) => {
  const h = State.habits.find((x) => x.id === id);
  if (!h) return;
  h.logs = h.logs || [];
  if (h.logs.includes(dayStr)) h.logs = h.logs.filter((d) => d !== dayStr);
  else h.logs.push(dayStr);
  saveAll();
  render();
};

function calcStreak(habit) {
  const set = new Set(habit.logs || []);
  let streak = 0;
  const cursor = new Date();
  while (set.has(cursor.toISOString().slice(0, 10))) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

window.openStatsModal = () => {
  const done = State.tasks.filter((x) => x.isCompleted).length;
  const total = State.tasks.length;
  const rate = total ? Math.round((done / total) * 100) : 0;
  const best = State.habits.reduce((m, h) => Math.max(m, calcStreak(h)), 0);
  const sheet = document.getElementById("modal-sheet");
  sheet.innerHTML = `
    <div class="card-title">${t("stats_title")}</div>
    <div class="stats-mini" style="justify-content:space-around;text-align:center;margin:16px 0">
      <div><div class="stat-num" style="color:var(--gold)">${rate}%</div><div class="stat-lbl">${t("stats_productivity")}</div></div>
      <div><div class="stat-num" style="color:var(--success)">${done}</div><div class="stat-lbl">${t("completed")}</div></div>
      <div><div class="stat-num" style="color:var(--danger)">${total - done}</div><div class="stat-lbl">${t("stats_unfinished")}</div></div>
      <div><div class="stat-num" style="color:var(--warning)">${best}</div><div class="stat-lbl">${t("stats_longest_streak")}</div></div>
    </div>
    <button class="btn-gold" onclick="closeModal()">${t("cancel")}</button>
  `;
  document.getElementById("modal-backdrop").classList.remove("hidden");
};

window.openAlarmsModal = () => {
  const sheet = document.getElementById("modal-sheet");
  sheet.innerHTML = `
    <div class="card-title">${t("alarms_title")}</div>
    ${State.alarms.map((a) => `
      <div class="task-item row-between">
        <div><strong>${a.time}</strong> <span style="color:var(--text-muted)">${escapeHTML(a.label)}</span></div>
        <button class="btn-outline" onclick="deleteAlarm('${a.id}')">🗑</button>
      </div>
    `).join("")}
    <div class="form-group" style="margin-top:10px"><input id="a-time" type="time" value="07:00" /></div>
    <div class="form-group"><input id="a-label" placeholder="${t("alarm_label_ph")}" /></div>
    <div style="display:flex;gap:8px">
      <button class="btn-outline" style="flex:1" onclick="closeModal()">${t("cancel")}</button>
      <button class="btn-gold" style="flex:1" onclick="saveAlarm()">${t("save")}</button>
    </div>
  `;
  document.getElementById("modal-backdrop").classList.remove("hidden");
};

window.saveAlarm = () => {
  const time = document.getElementById("a-time").value;
  const label = document.getElementById("a-label").value.trim();
  if (!time) return;
  State.alarms.push({ id: `a_${Date.now()}`, time, label, isEnabled: true });
  saveAll();
  openAlarmsModal();
};

window.deleteAlarm = (id) => {
  State.alarms = State.alarms.filter((x) => x.id !== id);
  saveAll();
  openAlarmsModal();
};

window.sendAIPrompt = async () => {
  const input = document.getElementById("ai-input");
  const msg = input.value.trim();
  if (!msg) return;
  State.messages.push({ isUser: true, text: msg });
  input.value = "";
  render();

  try {
    const resp = await fetch("/api/ai", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: msg,
        language: State.settings.language,
        currentDatetimeISO: new Date().toISOString(),
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        tasks: State.tasks,
        habits: State.habits,
      }),
    });
    const data = await resp.json();
    if (!resp.ok) throw new Error(data.error || "AI Error");
    State.messages.push({ isUser: false, text: data.reply, proposedTasks: data.proposed_tasks || [] });
  } catch (err) {
    State.messages.push({ isUser: false, text: err.message });
  }
  render();
};

window.applyAIPlan = (idx) => {
  const msg = State.messages[idx];
  if (!msg || !msg.proposedTasks) return;
  msg.proposedTasks.forEach((pt) => {
    State.tasks.push({
      id: `ai_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      title: pt.title,
      scheduledISO: new Date(`${pt.date_iso}T${pt.time_24}:00`).toISOString(),
      priority: pt.priority || "medium",
      category: pt.category || "work",
      reminderMinutes: pt.reminder_minutes ?? 15,
      isCompleted: false,
    });
  });
  msg.applied = true;
  saveAll();
  render();
};

window.enableWebPush = async () => {
  const statusEl = document.getElementById("push-status");
  try {
    const perm = await Notification.requestPermission();
    if (perm !== "granted") {
      statusEl.textContent = "Permission denied.";
      return;
    }
    const keyResp = await fetch("/api/push/vapid-public-key");
    const { publicKey, error } = await keyResp.json();
    if (error) throw new Error(error);

    const reg = await navigator.serviceWorker.ready;
    const sub = await reg.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: urlBase64ToUint8Array(publicKey),
    });

    await fetch("/api/push/subscribe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        clientId: State.clientId,
        subscription: sub,
        language: State.settings.language,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      }),
    });
    syncWithServer();
    statusEl.textContent = t("push_enabled_msg");
  } catch (err) {
    statusEl.textContent = err.message;
  }
};

window.sendTestPush = async () => {
  const statusEl = document.getElementById("push-status");
  try {
    const res = await fetch("/api/push/test", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ clientId: State.clientId, language: State.settings.language }),
    });
    const data = await res.json();
    statusEl.textContent = data.ok ? t("push_enabled_msg") : (data.error || "Error");
  } catch (err) {
    statusEl.textContent = err.message;
  }
};

window.exportBackup = () => {
  const blob = new Blob([JSON.stringify({ tasks: State.tasks, habits: State.habits, alarms: State.alarms }, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "lifeplanner-backup.json";
  a.click();
};

window.importBackup = (ev) => {
  const file = ev.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      if (Array.isArray(parsed.tasks)) State.tasks = parsed.tasks;
      if (Array.isArray(parsed.habits)) State.habits = parsed.habits;
      if (Array.isArray(parsed.alarms)) State.alarms = parsed.alarms;
      saveAll();
      render();
    } catch {}
  };
  reader.readAsText(file);
};

window.changeLanguage = (lang) => { State.settings.language = lang; saveAll(); render(); };
window.changeTheme = (theme) => { State.settings.theme = theme; saveAll(); render(); };
window.setCalMode = (mode) => { State.calMode = mode; render(); };
window.selectCalDate = (ds) => { State.selectedDate = ds; render(); };
window.closeModal = () => { document.getElementById("modal-backdrop").classList.add("hidden"); };

function urlBase64ToUint8Array(base64String) {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
  const rawData = atob(base64);
  return Uint8Array.from([...rawData].map((c) => c.charCodeAt(0)));
}

function escapeHTML(str) {
  return String(str || "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
}

// Init
document.getElementById("tab-bar").addEventListener("click", (e) => {
  const btn = e.target.closest(".tab-item");
  if (!btn) return;
  State.tab = btn.dataset.tab;
  render();
});
document.getElementById("fab-add").addEventListener("click", () => openTaskModal());
document.getElementById("btn-stats").addEventListener("click", openStatsModal);
document.getElementById("btn-alarms").addEventListener("click", openAlarmsModal);
document.getElementById("modal-backdrop").addEventListener("click", (e) => {
  if (e.target.id === "modal-backdrop") closeModal();
});

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("/sw.js").catch(() => {});
}

render();
