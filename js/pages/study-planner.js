document.addEventListener("DOMContentLoaded", () => {
  /* ---------------------------------------------------------
     1. POMODORO / STUDY SPRINT TIMER
     --------------------------------------------------------- */
  const RING_CIRCUMFERENCE = 376.99;
  const plannerRing = document.getElementById("plannerRing");
  const plannerClock = document.getElementById("plannerClock");
  const plannerClockState = document.getElementById("plannerClockState");
  const timerModeBadge = document.getElementById("timerModeBadge");
  const plannerStartBtn = document.getElementById("plannerStartBtn");
  const plannerResetBtn = document.getElementById("plannerResetBtn");
  const modeBtns = document.querySelectorAll(".timer-mode-btn");
  const plannerSprintCount = document.getElementById("plannerSprintCount");

  let modeMinutes = 25;
  let totalSeconds = 25 * 60;
  let remainingSeconds = totalSeconds;
  let timerId = null;
  let endTimestamp = 0;
  let completedSprints = 0;

  try {
    completedSprints = Number(localStorage.getItem("interactup_sprints_v1") || 0) || 0;
  } catch (e) {}

  const formatClock = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  const renderTimer = () => {
    if (plannerClock) plannerClock.textContent = formatClock(remainingSeconds);
    if (plannerRing) {
      const ratio = totalSeconds > 0 ? (totalSeconds - remainingSeconds) / totalSeconds : 0;
      plannerRing.style.strokeDashoffset = String(RING_CIRCUMFERENCE * ratio);
    }
    if (plannerSprintCount) plannerSprintCount.textContent = String(completedSprints);
  };

  const stopTimer = (label = "Paused") => {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
    if (plannerStartBtn) plannerStartBtn.textContent = remainingSeconds === totalSeconds ? "Start Sprint" : "Resume Sprint";
    if (plannerClockState) plannerClockState.textContent = label;
  };

  modeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      stopTimer("Ready to focus");
      modeBtns.forEach((b) => b.classList.toggle("active", b === btn));
      modeMinutes = Number(btn.dataset.minutes || 25);
      totalSeconds = modeMinutes * 60;
      remainingSeconds = totalSeconds;
      if (timerModeBadge) timerModeBadge.textContent = btn.textContent.trim();
      if (plannerStartBtn) plannerStartBtn.textContent = "Start Sprint";
      renderTimer();
    });
  });

  plannerStartBtn?.addEventListener("click", () => {
    if (timerId) {
      stopTimer("Paused");
      return;
    }
    if (remainingSeconds <= 0) {
      remainingSeconds = totalSeconds;
    }
    endTimestamp = Date.now() + remainingSeconds * 1000;
    plannerStartBtn.textContent = "Pause";
    if (plannerClockState) plannerClockState.textContent = "Sprint in progress...";

    timerId = setInterval(() => {
      remainingSeconds = Math.max(0, Math.ceil((endTimestamp - Date.now()) / 1000));
      renderTimer();
      if (remainingSeconds <= 0) {
        stopTimer("Sprint complete!");
        if (plannerStartBtn) plannerStartBtn.textContent = "Start Another";
        completedSprints += 1;
        try {
          localStorage.setItem("interactup_sprints_v1", String(completedSprints));
        } catch (e) {}
        renderTimer();
      }
    }, 250);
  });

  plannerResetBtn?.addEventListener("click", () => {
    stopTimer("Ready to focus");
    remainingSeconds = totalSeconds;
    if (plannerStartBtn) plannerStartBtn.textContent = "Start Sprint";
    renderTimer();
  });

  renderTimer();

  /* ---------------------------------------------------------
     2. STUDY TASK BOARD & WEEKLY WORKLOAD MAP
     --------------------------------------------------------- */
  const STORAGE_KEY = "interactup_study_tasks_v1";
  const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const defaultTasks = [
    { id: "t1", title: "Active Recall: Core Lecture Notes", category: "Core Study", day: "Mon", minutes: 45, priority: "High", done: true },
    { id: "t2", title: "30s Speaker Booth Impromptu Drill", category: "Speaking & Debate", day: "Tue", minutes: 20, priority: "Normal", done: false },
    { id: "t3", title: "Case Framework Summary & Flashcards", category: "Case & Reading", day: "Thu", minutes: 40, priority: "High", done: false },
    { id: "t4", title: "Mock Press Cross-Question Prep", category: "Speaking & Debate", day: "Sat", minutes: 30, priority: "Normal", done: false }
  ];

  let tasks = [];
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    tasks = Array.isArray(saved) && saved.length ? saved : defaultTasks;
  } catch (e) {
    tasks = [...defaultTasks];
  }

  let statusFilter = "all";
  let dayFilter = "all";

  const plannerTaskForm = document.getElementById("plannerTaskForm");
  const plannerTaskList = document.getElementById("plannerTaskList");
  const plannerTotalCount = document.getElementById("plannerTotalCount");
  const plannerDoneCount = document.getElementById("plannerDoneCount");
  const boardProgressLabel = document.getElementById("boardProgressLabel");
  const boardMinutesLabel = document.getElementById("boardMinutesLabel");
  const boardProgressFill = document.getElementById("boardProgressFill");
  const clearDoneTasksBtn = document.getElementById("clearDoneTasksBtn");
  const filterBtns = document.querySelectorAll("[data-task-filter]");
  const plannerWeekGrid = document.getElementById("plannerWeekGrid");

  const saveTasks = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (e) {}
  };

  const renderWeekGrid = () => {
    if (!plannerWeekGrid) return;
    plannerWeekGrid.innerHTML = "";
    DAYS.forEach((day) => {
      const dayTasks = tasks.filter((t) => t.day === day);
      const mins = dayTasks.reduce((sum, t) => sum + Number(t.minutes || 0), 0);
      const doneCount = dayTasks.filter((t) => t.done).length;
      const pct = dayTasks.length ? Math.round((doneCount / dayTasks.length) * 100) : 0;

      const card = document.createElement("button");
      card.type = "button";
      card.className = `week-day-card${dayFilter === day ? " active" : ""}`;
      card.dataset.day = day;

      const strong = document.createElement("strong");
      strong.textContent = day;
      const countSpan = document.createElement("span");
      countSpan.textContent = `${dayTasks.length} task${dayTasks.length === 1 ? "" : "s"}`;
      const minsSpan = document.createElement("span");
      minsSpan.textContent = `${mins} mins`;

      const bar = document.createElement("div");
      bar.className = "week-day-bar";
      const fill = document.createElement("i");
      fill.style.width = `${pct}%`;
      bar.appendChild(fill);

      card.append(strong, countSpan, minsSpan, bar);
      card.addEventListener("click", () => {
        dayFilter = dayFilter === day ? "all" : day;
        renderPlanner();
      });
      plannerWeekGrid.appendChild(card);
    });
  };

  const renderPlanner = () => {
    const total = tasks.length;
    const done = tasks.filter((t) => t.done).length;
    const totalMins = tasks.reduce((sum, t) => sum + Number(t.minutes || 0), 0);
    const pct = total ? Math.round((done / total) * 100) : 0;

    if (plannerTotalCount) plannerTotalCount.textContent = String(total);
    if (plannerDoneCount) plannerDoneCount.textContent = String(done);
    if (boardProgressLabel) boardProgressLabel.textContent = `${pct}% completed`;
    if (boardMinutesLabel) boardMinutesLabel.textContent = `${totalMins} mins planned`;
    if (boardProgressFill) boardProgressFill.style.width = `${pct}%`;

    const visible = tasks.filter((t) => {
      const statusOk =
        statusFilter === "all" ||
        (statusFilter === "pending" && !t.done) ||
        (statusFilter === "done" && t.done);
      const dayOk = dayFilter === "all" || t.day === dayFilter;
      return statusOk && dayOk;
    });

    if (plannerTaskList) {
      plannerTaskList.innerHTML = "";
      if (!visible.length) {
        const empty = document.createElement("div");
        empty.className = "planner-empty";
        empty.textContent = dayFilter === "all"
          ? "No study tasks in this view yet. Add a focused block to begin!"
          : `No tasks scheduled for ${dayFilter}. Click ${dayFilter} again to show all days.`;
        plannerTaskList.appendChild(empty);
      } else {
        visible.forEach((task) => {
          const item = document.createElement("div");
          item.className = `planner-task-item${task.done ? " is-done" : ""}`;

          const cb = document.createElement("input");
          cb.type = "checkbox";
          cb.className = "task-check";
          cb.checked = Boolean(task.done);
          cb.setAttribute("aria-label", `Mark ${task.title} complete`);
          cb.addEventListener("change", () => {
            task.done = cb.checked;
            saveTasks();
            renderPlanner();
          });

          const body = document.createElement("div");
          const title = document.createElement("span");
          title.className = "task-item-title";
          title.textContent = task.title;

          const meta = document.createElement("div");
          meta.className = "task-item-meta";

          const catPill = document.createElement("span");
          catPill.className = "task-pill";
          catPill.textContent = task.category;

          const dayPill = document.createElement("span");
          dayPill.className = "task-pill";
          dayPill.textContent = `${task.day} • ${task.minutes}m`;

          meta.append(catPill, dayPill);
          if (task.priority === "High") {
            const prioPill = document.createElement("span");
            prioPill.className = "task-pill is-high";
            prioPill.textContent = "High Focus";
            meta.appendChild(prioPill);
          }

          body.append(title, meta);

          const delBtn = document.createElement("button");
          delBtn.type = "button";
          delBtn.className = "task-delete-btn";
          delBtn.setAttribute("aria-label", `Remove ${task.title}`);
          delBtn.textContent = "✕";
          delBtn.addEventListener("click", () => {
            tasks = tasks.filter((t) => t.id !== task.id);
            saveTasks();
            renderPlanner();
          });

          item.append(cb, body, delBtn);
          plannerTaskList.appendChild(item);
        });
      }
    }

    renderWeekGrid();
  };

  plannerTaskForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const titleEl = document.getElementById("taskTitle");
    const catEl = document.getElementById("taskCategory");
    const dayEl = document.getElementById("taskDay");
    const minsEl = document.getElementById("taskMinutes");
    const prioEl = document.getElementById("taskPriority");

    const title = titleEl?.value.trim();
    if (!title) return;

    tasks.unshift({
      id: `t_${Date.now()}`,
      title,
      category: catEl?.value || "Core Study",
      day: dayEl?.value || "Mon",
      minutes: Math.max(10, Math.min(180, Number(minsEl?.value || 30))),
      priority: prioEl?.value || "Normal",
      done: false
    });
    saveTasks();
    plannerTaskForm.reset();
    if (minsEl) minsEl.value = "30";
    renderPlanner();
  });

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      statusFilter = btn.dataset.taskFilter || "all";
      filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
      renderPlanner();
    });
  });

  clearDoneTasksBtn?.addEventListener("click", () => {
    tasks = tasks.filter((t) => !t.done);
    saveTasks();
    renderPlanner();
  });

  renderPlanner();
});
