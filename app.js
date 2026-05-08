(function () {
  const STORAGE_KEY = 'salibuddy.currentWorkout';
  const HISTORY_STORAGE_KEY = 'salibuddy.workoutHistory';
  const TEMPLATE_STORAGE_KEY = 'salibuddy.workoutTemplates';
  const DEFAULT_WORKOUT_TITLE = 'Yläkroppa-päivä';

  const navItems = document.querySelectorAll('.nav-item');
  const panels = document.querySelectorAll('.tab-panel');
  const viewTitle = document.getElementById('view-title');
  const exerciseForm = document.getElementById('exercise-form');
  const exerciseFormError = document.getElementById('exercise-form-error');
  const exerciseList = document.getElementById('exercise-list');
  const todayMainHero = document.getElementById('today-main-hero');
  const todayTemplatePanel = document.getElementById('today-template-panel');
  const todayTemplateSelect = document.getElementById('today-template-select');
  const todayTemplateEmpty = document.getElementById('today-template-empty');
  const todayTemplateSummary = document.getElementById('today-template-summary');
  const todayTemplateSummaryTitle = document.getElementById('today-template-summary-title');
  const todayTemplateSummaryMeta = document.getElementById('today-template-summary-meta');
  const todayTemplateSummaryList = document.getElementById('today-template-summary-list');
  const todayTemplateFeedback = document.getElementById('today-template-feedback');
  const startTemplateWorkoutButton = document.getElementById('start-template-workout-button');
  const todayMainExercises = document.getElementById('today-main-exercises');
  const todayFinishPanel = document.getElementById('today-finish-panel');
  const todayEmptyState = document.getElementById('today-empty-state');
  const todayWorkoutTitle = document.getElementById('today-workout-title');
  const todayWorkoutDate = document.getElementById('today-workout-date');
  const todayProgressCount = document.getElementById('today-progress-count');
  const todayProgressBar = document.getElementById('today-progress-bar');
  const todayExerciseCount = document.getElementById('today-exercise-count');
  const editWorkoutTitleButton = document.getElementById('edit-workout-title-button');
  const workoutTitleForm = document.getElementById('workout-title-form');
  const workoutTitleInput = document.getElementById('workout-title-input');
  const workoutTitleError = document.getElementById('workout-title-error');
  const cancelWorkoutTitleEditButton = document.getElementById('cancel-workout-title-edit-button');
  const currentExerciseEditView = document.getElementById('current-exercise-edit-view');
  const currentExerciseEditBackButton = document.getElementById('current-exercise-edit-back-button');
  const currentExerciseEditForm = document.getElementById('current-exercise-edit-form');
  const currentExerciseEditHeading = document.getElementById('current-exercise-edit-heading');
  const currentExerciseEditNameInput = document.getElementById('current-exercise-edit-name');
  const currentSetEditList = document.getElementById('current-set-edit-list');
  const addCurrentSetButton = document.getElementById('add-current-set-button');
  const currentExerciseEditFeedback = document.getElementById('current-exercise-edit-feedback');
  const cancelCurrentExerciseEditButton = document.getElementById('cancel-current-exercise-edit-button');
  const deleteCurrentExerciseButton = document.getElementById('delete-current-exercise-button');
  const finishWorkoutButton = document.getElementById('finish-workout-button');
  const workoutFeedback = document.getElementById('workout-feedback');
  const historyCount = document.getElementById('history-count');
  const historyEmptyState = document.getElementById('history-empty-state');
  const historyList = document.getElementById('history-list');
  const historyListView = document.getElementById('history-list-view');
  const historyDetailView = document.getElementById('history-detail-view');
  const historyBackButton = document.getElementById('history-back-button');
  const historyDetailTitle = document.getElementById('history-detail-title');
  const historyDetailDate = document.getElementById('history-detail-date');
  const historyDetailStatus = document.getElementById('history-detail-status');
  const historyDetailSets = document.getElementById('history-detail-sets');
  const historyDetailExercises = document.getElementById('history-detail-exercises');
  const historyDetailList = document.getElementById('history-detail-list');
  const deleteHistoryWorkoutButton = document.getElementById('delete-history-workout-button');
  const templateCount = document.getElementById('template-count');
  const templateEmptyState = document.getElementById('template-empty-state');
  const templateList = document.getElementById('template-list');
  const templateListView = document.getElementById('template-list-view');
  const templateDetailView = document.getElementById('template-detail-view');
  const templateEditView = document.getElementById('template-edit-view');
  const templateCreateView = document.getElementById('template-create-view');
  const createTemplateButton = document.getElementById('create-template-button');
  const templateDetailBackButton = document.getElementById('template-detail-back-button');
  const templateEditBackButton = document.getElementById('template-edit-back-button');
  const templateCreateBackButton = document.getElementById('template-create-back-button');
  const templateDetailTitle = document.getElementById('template-detail-title');
  const templateDetailExerciseCount = document.getElementById('template-detail-exercise-count');
  const templateDetailDuration = document.getElementById('template-detail-duration');
  const templateDetailList = document.getElementById('template-detail-list');
  const templateDetailFeedback = document.getElementById('template-detail-feedback');
  const editTemplateButton = document.getElementById('edit-template-button');
  const deleteTemplateButton = document.getElementById('delete-template-button');
  const templateForm = document.getElementById('template-form');
  const templateNameInput = document.getElementById('template-name');
  const templateExerciseNameInput = document.getElementById('template-exercise-name');
  const templateExerciseSetsInput = document.getElementById('template-exercise-sets');
  const templateExerciseRepsInput = document.getElementById('template-exercise-reps');
  const templateExerciseWeightInput = document.getElementById('template-exercise-weight');
  const templateExerciseError = document.getElementById('template-exercise-error');
  const templateDraftCount = document.getElementById('template-draft-count');
  const templateDraftEmpty = document.getElementById('template-draft-empty');
  const templateDraftList = document.getElementById('template-draft-list');
  const templateFormFeedback = document.getElementById('template-form-feedback');
  const templateEditForm = document.getElementById('template-edit-form');
  const templateEditHeading = document.getElementById('template-edit-heading');
  const templateEditNameInput = document.getElementById('template-edit-name');
  const templateEditExerciseNameInput = document.getElementById('template-edit-exercise-name');
  const templateEditExerciseSetsInput = document.getElementById('template-edit-exercise-sets');
  const templateEditExerciseRepsInput = document.getElementById('template-edit-exercise-reps');
  const templateEditExerciseWeightInput = document.getElementById('template-edit-exercise-weight');
  const templateEditExerciseError = document.getElementById('template-edit-exercise-error');
  const templateEditDraftCount = document.getElementById('template-edit-draft-count');
  const templateEditDraftEmpty = document.getElementById('template-edit-draft-empty');
  const templateEditList = document.getElementById('template-edit-list');
  const templateEditFeedback = document.getElementById('template-edit-feedback');
  const progressHistoryCount = document.getElementById('progress-history-count');
  const progressPeriodControl = document.getElementById('progress-period-control');
  const progressPeriodLabel = document.getElementById('progress-period-label');
  const progressWorkoutCount = document.getElementById('progress-workout-count');
  const progressWorkoutCaption = document.getElementById('progress-workout-caption');
  const progressHistoryEmptyState = document.getElementById('progress-history-empty-state');
  const progressExerciseEmptyState = document.getElementById('progress-exercise-empty-state');
  const progressDetail = document.getElementById('progress-detail');
  const progressExerciseSelect = document.getElementById('progress-exercise-select');
  const progressLatestWeight = document.getElementById('progress-latest-weight');
  const progressWeightChange = document.getElementById('progress-weight-change');
  const progressChartWrap = document.getElementById('progress-chart-wrap');
  const progressChartNote = document.getElementById('progress-chart-note');
  let currentWorkout = loadCurrentWorkout();
  let editingCurrentExerciseId = null;
  let currentExerciseEditDraft = null;
  let selectedHistoryId = null;
  let selectedTemplateId = null;
  let selectedTodayTemplateId = '';
  let templateViewMode = 'list';
  let templateDraft = createEmptyTemplateDraft();
  let editingTemplateOriginal = '';
  let selectedProgressPeriodDays = 7;
  let selectedProgressExerciseKey = '';
  let textEntryFocusTimer = null;

  function isTextEntryElement(element) {
    return Boolean(
      element &&
      element.matches &&
      element.matches('input, textarea, select')
    );
  }

  function updateTextEntryState() {
    const hasTextEntryFocus = isTextEntryElement(document.activeElement);
    document.body.classList.toggle('is-text-entry-active', hasTextEntryFocus);
  }

  function setTextEntryState(isActive) {
    document.body.classList.toggle('is-text-entry-active', isActive);
  }

  function scheduleTextEntryStateUpdate() {
    window.clearTimeout(textEntryFocusTimer);
    textEntryFocusTimer = window.setTimeout(updateTextEntryState, 80);
  }

  function applyIconMappings() {
    document.querySelectorAll('[data-app-icon]').forEach((icon) => {
      icon.setAttribute('data-lucide', window.getAppIcon(icon.dataset.appIcon));
    });

    document.querySelectorAll('[data-exercise-icon]').forEach((icon) => {
      icon.setAttribute('data-lucide', window.getExerciseIcon(icon.dataset.exerciseIcon));
    });
  }

  function getLocalDateString(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  function createId() {
    if (window.crypto && window.crypto.randomUUID) {
      return window.crypto.randomUUID();
    }

    return `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;
  }

  function createDefaultWorkout() {
    const now = new Date();

    return {
      schemaVersion: 1,
      workoutId: createId(),
      title: DEFAULT_WORKOUT_TITLE,
      workoutDate: getLocalDateString(now),
      sourceTemplateId: null,
      startedAt: now.toISOString(),
      updatedAt: now.toISOString(),
      exercises: []
    };
  }

  function createWorkoutFromTemplate(template) {
    const now = new Date();

    return {
      schemaVersion: 1,
      workoutId: createId(),
      title: template.name,
      workoutDate: getLocalDateString(now),
      sourceTemplateId: template.templateId,
      startedAt: now.toISOString(),
      updatedAt: now.toISOString(),
      exercises: template.exercises.map((exercise) => ({
        id: createId(),
        name: exercise.name,
        targetSets: exercise.targetSets,
        targetReps: exercise.targetReps,
        targetWeightKg: exercise.targetWeightKg,
        sets: Array.from({ length: exercise.targetSets }, (_, index) => ({
          id: createId(),
          setNumber: index + 1,
          reps: exercise.targetReps,
          weightKg: exercise.targetWeightKg,
          completed: false,
          completedAt: null
        })),
        createdAt: now.toISOString()
      }))
    };
  }

  function isValidWorkout(workout) {
    return Boolean(
      workout &&
      workout.schemaVersion === 1 &&
      typeof workout.workoutId === 'string' &&
      typeof workout.title === 'string' &&
      typeof workout.workoutDate === 'string' &&
      Array.isArray(workout.exercises)
    );
  }

  function loadCurrentWorkout() {
    try {
      const storedWorkout = localStorage.getItem(STORAGE_KEY);
      if (!storedWorkout) {
        return createDefaultWorkout();
      }

      const parsedWorkout = JSON.parse(storedWorkout);
      if (isValidWorkout(parsedWorkout)) {
        return parsedWorkout;
      }
    } catch (error) {
      // Invalid local data should not prevent the app from opening.
    }

    return createDefaultWorkout();
  }

  function saveCurrentWorkout() {
    currentWorkout.updatedAt = new Date().toISOString();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(currentWorkout));
  }

  function loadWorkoutHistory() {
    try {
      const storedHistory = localStorage.getItem(HISTORY_STORAGE_KEY);
      if (!storedHistory) {
        return [];
      }

      const parsedHistory = JSON.parse(storedHistory);
      if (Array.isArray(parsedHistory)) {
        return parsedHistory;
      }
    } catch (error) {
      // Invalid history data should not block saving a new workout.
    }

    return [];
  }

  function saveWorkoutHistory(history) {
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history));
  }

  function loadWorkoutTemplates() {
    try {
      const storedTemplates = localStorage.getItem(TEMPLATE_STORAGE_KEY);
      if (!storedTemplates) {
        return [];
      }

      const parsedTemplates = JSON.parse(storedTemplates);
      if (Array.isArray(parsedTemplates)) {
        return parsedTemplates;
      }
    } catch (error) {
      // Invalid template data should not prevent the app from opening.
    }

    return [];
  }

  function saveWorkoutTemplates(templates) {
    localStorage.setItem(TEMPLATE_STORAGE_KEY, JSON.stringify(templates));
  }

  function getWorkoutProgress() {
    const sets = currentWorkout.exercises.flatMap((exercise) => exercise.sets);
    const totalSets = sets.length;
    const completedSets = sets.filter((set) => set.completed).length;
    const progressPercentage = totalSets === 0 ? 0 : Math.round((completedSets / totalSets) * 100);

    return { completedSets, totalSets, progressPercentage };
  }

  function cloneWorkoutExercises() {
    return currentWorkout.exercises.map((exercise) => ({
      id: exercise.id,
      name: exercise.name,
      targetSets: exercise.targetSets,
      targetReps: exercise.targetReps,
      targetWeightKg: exercise.targetWeightKg,
      sets: exercise.sets.map((set) => ({
        id: set.id,
        setNumber: set.setNumber,
        reps: set.reps,
        weightKg: set.weightKg,
        completed: set.completed,
        completedAt: set.completedAt
      })),
      createdAt: exercise.createdAt
    }));
  }

  function createHistorySnapshot() {
    const now = new Date();
    const { completedSets, totalSets } = getWorkoutProgress();

    return {
      schemaVersion: 1,
      historyId: createId(),
      workoutId: currentWorkout.workoutId,
      title: currentWorkout.title,
      workoutDate: currentWorkout.workoutDate,
      sourceTemplateId: currentWorkout.sourceTemplateId,
      startedAt: currentWorkout.startedAt,
      completedAt: now.toISOString(),
      completedDate: getLocalDateString(now),
      totalSets,
      completedSets,
      completionStatus: totalSets > 0 && completedSets === totalSets ? 'complete' : 'partial',
      exercises: cloneWorkoutExercises()
    };
  }

  function formatWeight(weight) {
    return Number.isInteger(weight) ? String(weight) : String(weight).replace('.', ',');
  }

  function getExerciseCountText(count) {
    if (count === 0) {
      return 'Ei vielä liikkeitä';
    }

    return count === 1 ? '1 liike' : `${count} liikettä`;
  }

  function getHistoryCountText(count) {
    if (count === 0) {
      return '0 treeniä';
    }

    return count === 1 ? '1 treeni' : `${count} treeniä`;
  }

  function getHistoryExerciseCountText(count) {
    return count === 1 ? '1 liike' : `${count} liikettä`;
  }

  function getTemplateCountText(count) {
    if (count === 0) {
      return '0 pohjaa';
    }

    return count === 1 ? '1 pohja' : `${count} pohjaa`;
  }

  function getCompletionStatusText(status) {
    if (status === 'complete') {
      return 'Valmis';
    }

    if (status === 'partial') {
      return 'Kesken tallennettu';
    }

    return 'Tallennettu';
  }

  function getSafeNumber(value, fallback = 0) {
    return Number.isFinite(value) ? value : fallback;
  }

  function parseLocalDateString(value) {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
      return null;
    }

    const [year, month, day] = value.split('-').map(Number);
    const date = new Date(year, month - 1, day);
    if (
      date.getFullYear() !== year ||
      date.getMonth() !== month - 1 ||
      date.getDate() !== day
    ) {
      return null;
    }

    return date;
  }

  function normalizeExerciseName(name) {
    return String(name || '').trim().toLocaleLowerCase('fi-FI');
  }

  function getProgressPeriodLabel(days) {
    if (days === 28) {
      return 'Viimeiset 4 vk';
    }

    if (days === 84) {
      return 'Viimeiset 12 vk';
    }

    return 'Viimeiset 7 pv';
  }

  function getProgressPeriodStart(days) {
    const start = new Date();
    start.setHours(0, 0, 0, 0);
    start.setDate(start.getDate() - days + 1);
    return start;
  }

  function countWorkoutsInPeriod(history, days) {
    const start = getProgressPeriodStart(days);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return history.filter((entry) => {
      const date = parseLocalDateString(entry && (entry.completedDate || entry.workoutDate));
      return date && date >= start && date <= today;
    }).length;
  }

  function collectProgressExerciseOptions(history) {
    const options = new Map();

    history.forEach((entry) => {
      const exercises = Array.isArray(entry && entry.exercises) ? entry.exercises : [];
      exercises.forEach((exercise) => {
        const label = String(exercise && exercise.name ? exercise.name : '').trim();
        const key = normalizeExerciseName(label);
        const sets = Array.isArray(exercise && exercise.sets) ? exercise.sets : [];
        const hasCompletedWeight = sets.some((set) => set && set.completed === true && Number.isFinite(set.weightKg));

        if (!key || !hasCompletedWeight || options.has(key)) {
          return;
        }

        options.set(key, { key, label });
      });
    });

    return Array.from(options.values())
      .sort((first, second) => first.label.localeCompare(second.label, 'fi'));
  }

  function getExerciseProgressPoints(history, exerciseKey) {
    return history
      .map((entry) => {
        const date = entry && (entry.completedDate || entry.workoutDate);
        if (!parseLocalDateString(date)) {
          return null;
        }

        const weights = [];
        const exercises = Array.isArray(entry.exercises) ? entry.exercises : [];
        exercises.forEach((exercise) => {
          if (normalizeExerciseName(exercise && exercise.name) !== exerciseKey) {
            return;
          }

          const sets = Array.isArray(exercise.sets) ? exercise.sets : [];
          sets.forEach((set) => {
            if (set && set.completed === true && Number.isFinite(set.weightKg)) {
              weights.push(set.weightKg);
            }
          });
        });

        if (weights.length === 0) {
          return null;
        }

        return {
          date,
          completedAt: entry.completedAt || '',
          weightKg: Math.max(...weights)
        };
      })
      .filter(Boolean)
      .sort((first, second) => {
        if (first.date === second.date) {
          return first.completedAt.localeCompare(second.completedAt);
        }

        return first.date.localeCompare(second.date);
      });
  }

  function renderProgressChart(points) {
    if (!progressChartWrap) {
      return;
    }

    progressChartWrap.replaceChildren();

    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 320 164');
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', 'Painokehityksen viivakaavio');

    [34, 78, 122].forEach((y) => {
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('class', 'progress-chart-grid');
      line.setAttribute('x1', '18');
      line.setAttribute('x2', '302');
      line.setAttribute('y1', String(y));
      line.setAttribute('y2', String(y));
      svg.appendChild(line);
    });

    if (points.length === 0) {
      progressChartWrap.appendChild(svg);
      return;
    }

    const weights = points.map((point) => point.weightKg);
    const minWeight = Math.min(...weights);
    const maxWeight = Math.max(...weights);
    const range = maxWeight - minWeight;
    const width = 264;
    const left = 28;
    const top = 24;
    const height = 102;
    const coordinates = points.map((point, index) => {
      const x = points.length === 1 ? left + width / 2 : left + (width / (points.length - 1)) * index;
      const y = range === 0 ? top + height / 2 : top + height - ((point.weightKg - minWeight) / range) * height;
      return { x, y, point };
    });

    if (coordinates.length > 1) {
      const polyline = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
      polyline.setAttribute('class', 'progress-chart-line');
      polyline.setAttribute('points', coordinates.map((item) => `${item.x},${item.y}`).join(' '));
      svg.appendChild(polyline);
    }

    coordinates.forEach((item) => {
      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('class', 'progress-chart-dot');
      circle.setAttribute('cx', String(item.x));
      circle.setAttribute('cy', String(item.y));
      circle.setAttribute('r', '5');
      svg.appendChild(circle);
    });

    const firstLabel = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    firstLabel.setAttribute('class', 'progress-chart-label');
    firstLabel.setAttribute('x', '18');
    firstLabel.setAttribute('y', '150');
    firstLabel.textContent = points[0].date.slice(5);
    svg.appendChild(firstLabel);

    const lastLabel = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    lastLabel.setAttribute('class', 'progress-chart-label');
    lastLabel.setAttribute('x', '302');
    lastLabel.setAttribute('y', '150');
    lastLabel.setAttribute('text-anchor', 'end');
    lastLabel.textContent = points[points.length - 1].date.slice(5);
    svg.appendChild(lastLabel);

    progressChartWrap.appendChild(svg);
  }

  function renderProgressView() {
    const history = loadWorkoutHistory();
    const exerciseOptions = collectProgressExerciseOptions(history);
    const workoutCount = countWorkoutsInPeriod(history, selectedProgressPeriodDays);

    if (progressHistoryCount) {
      progressHistoryCount.textContent = getHistoryCountText(history.length);
    }

    if (progressPeriodLabel) {
      progressPeriodLabel.textContent = getProgressPeriodLabel(selectedProgressPeriodDays);
    }

    if (progressWorkoutCount) {
      progressWorkoutCount.textContent = String(workoutCount);
    }

    if (progressWorkoutCaption) {
      progressWorkoutCaption.textContent = workoutCount === 1 ? 'treeni valitulla jaksolla' : 'treeniä valitulla jaksolla';
    }

    if (progressPeriodControl) {
      progressPeriodControl.querySelectorAll('[data-progress-period]').forEach((button) => {
        const isActive = Number(button.dataset.progressPeriod) === selectedProgressPeriodDays;
        button.classList.toggle('is-active', isActive);
      });
    }

    const hasHistory = history.length > 0;
    const hasExerciseOptions = exerciseOptions.length > 0;

    if (progressHistoryEmptyState) {
      progressHistoryEmptyState.hidden = hasHistory;
    }

    if (progressExerciseEmptyState) {
      progressExerciseEmptyState.hidden = !hasHistory || hasExerciseOptions;
    }

    if (progressDetail) {
      progressDetail.hidden = !hasHistory || !hasExerciseOptions;
    }

    if (!hasHistory || !hasExerciseOptions) {
      return;
    }

    if (!selectedProgressExerciseKey || !exerciseOptions.some((option) => option.key === selectedProgressExerciseKey)) {
      selectedProgressExerciseKey = exerciseOptions[0].key;
    }

    if (progressExerciseSelect) {
      progressExerciseSelect.replaceChildren();
      exerciseOptions.forEach((option) => {
        const item = document.createElement('option');
        item.value = option.key;
        item.textContent = option.label;
        item.selected = option.key === selectedProgressExerciseKey;
        progressExerciseSelect.appendChild(item);
      });
    }

    const points = getExerciseProgressPoints(history, selectedProgressExerciseKey);
    const latestPoint = points[points.length - 1];
    const firstPoint = points[0];

    if (progressLatestWeight) {
      progressLatestWeight.textContent = latestPoint ? `${formatWeight(latestPoint.weightKg)} kg` : '0 kg';
    }

    if (progressWeightChange) {
      const change = latestPoint && firstPoint ? latestPoint.weightKg - firstPoint.weightKg : 0;
      const prefix = change > 0 ? '+' : '';
      progressWeightChange.textContent = points.length > 1 ? `${prefix}${formatWeight(change)} kg` : '0 kg';
    }

    if (progressChartNote) {
      progressChartNote.textContent = points.length > 1
        ? `${points.length} treeniä mukana. Kaavio käyttää jokaisen treenin suurinta tehtyä sarjapainoa.`
        : 'Tarvitaan toinen treeni suunnan näyttämiseen.';
    }

    renderProgressChart(points);
  }

  function calculateEstimatedDurationMinutes(exercises) {
    const totalSets = exercises.reduce((sum, exercise) => sum + getSafeNumber(exercise.targetSets), 0);
    return Math.max(15, Math.round(exercises.length * 5 + totalSets * 3));
  }

  function createEmptyTemplateDraft() {
    return {
      name: '',
      exercises: []
    };
  }

  function createTemplateDraftFromTemplate(template) {
    const exercises = Array.isArray(template.exercises) ? template.exercises : [];

    return {
      schemaVersion: template.schemaVersion || 1,
      templateId: template.templateId,
      name: template.name || '',
      createdAt: template.createdAt || new Date().toISOString(),
      exercises: exercises.map((exercise, index) => ({
        id: exercise.id || createId(),
        name: exercise.name || '',
        targetSets: getSafeNumber(exercise.targetSets),
        targetReps: getSafeNumber(exercise.targetReps),
        targetWeightKg: getSafeNumber(exercise.targetWeightKg),
        order: getSafeNumber(exercise.order, index + 1)
      }))
    };
  }

  function getTemplateDraftSignature(draft) {
    return JSON.stringify({
      name: String(draft.name || '').trim(),
      exercises: draft.exercises.map((exercise, index) => ({
        id: exercise.id,
        name: String(exercise.name || '').trim(),
        targetSets: Number.isInteger(exercise.targetSets) ? exercise.targetSets : 'invalid',
        targetReps: Number.isInteger(exercise.targetReps) ? exercise.targetReps : 'invalid',
        targetWeightKg: Number.isFinite(exercise.targetWeightKg) ? exercise.targetWeightKg : 'invalid',
        order: index + 1
      }))
    });
  }

  function templateDraftHasContent() {
    return Boolean(
      templateDraft.name.trim() ||
      templateDraft.exercises.length ||
      (templateNameInput && templateNameInput.value.trim())
    );
  }

  function templateEditDraftHasChanges() {
    syncTemplateEditDraftFromInputs();
    return getTemplateDraftSignature(templateDraft) !== editingTemplateOriginal;
  }

  function createSetRow(set, exerciseId) {
    const row = document.createElement('button');
    row.className = `set-row${set.completed ? ' is-completed' : ''}`;
    row.type = 'button';
    row.dataset.action = 'toggle-set';
    row.dataset.exerciseId = exerciseId;
    row.dataset.setId = set.id;
    row.setAttribute('aria-pressed', String(set.completed));
    row.innerHTML = `
      <span class="set-status"><i data-app-icon="${set.completed ? 'complete' : 'sets'}"></i></span>
      <span>Sarja ${set.setNumber}</span>
      <span>${set.reps} toistoa</span>
      <strong>${formatWeight(set.weightKg)} kg</strong>
    `;

    return row;
  }

  function cloneCurrentExerciseForEdit(exercise) {
    return {
      id: exercise.id,
      name: exercise.name || '',
      targetSets: getSafeNumber(exercise.targetSets, 1),
      targetReps: getSafeNumber(exercise.targetReps, 1),
      targetWeightKg: getSafeNumber(exercise.targetWeightKg, 0),
      createdAt: exercise.createdAt,
      sets: Array.isArray(exercise.sets)
        ? exercise.sets.map((set, index) => ({
            id: set.id || createId(),
            setNumber: getSafeNumber(set.setNumber, index + 1),
            reps: getSafeNumber(set.reps, exercise.targetReps || 1),
            weightKg: getSafeNumber(set.weightKg, exercise.targetWeightKg || 0),
            completed: set.completed === true,
            completedAt: set.completedAt || null
          }))
        : []
    };
  }

  function renumberSets(sets) {
    return sets.map((set, index) => ({ ...set, setNumber: index + 1 }));
  }

  function updateExerciseTargetsFromSets(exercise) {
    const sets = Array.isArray(exercise.sets) ? exercise.sets : [];
    if (sets.length === 0) {
      exercise.targetSets = 0;
      return;
    }

    const firstSet = sets[0];

    exercise.targetSets = sets.length;
    exercise.targetReps = firstSet.reps;
    exercise.targetWeightKg = firstSet.weightKg;
  }

  function createCurrentSetEditRow(set, canRemove) {
    const row = document.createElement('div');
    row.className = `current-set-edit-row${set.completed ? ' is-completed' : ''}`;
    row.dataset.currentSetId = set.id;
    row.innerHTML = `
      <div class="current-set-label">
        <span>Sarja ${set.setNumber}</span>
        <small>${set.completed ? 'Tehty' : 'Kesken'}</small>
      </div>
      <label class="form-field" for="current-set-reps-${set.id}">
        <span>Toistot</span>
        <input id="current-set-reps-${set.id}" data-current-set-field="reps" data-current-set-id="${set.id}" type="number" inputmode="numeric" min="1" step="1" value="${escapeAttribute(getSafeNumber(set.reps, 1))}">
      </label>
      <label class="form-field" for="current-set-weight-${set.id}">
        <span>Paino</span>
        <input id="current-set-weight-${set.id}" data-current-set-field="weightKg" data-current-set-id="${set.id}" type="number" inputmode="decimal" min="0" step="0.5" value="${escapeAttribute(getSafeNumber(set.weightKg, 0))}">
      </label>
      <button class="delete-button" type="button" data-action="remove-current-set" data-current-set-id="${set.id}" aria-label="Poista sarja ${set.setNumber}" ${canRemove ? '' : 'disabled'}>
        <i data-app-icon="delete"></i>
      </button>
    `;

    return row;
  }

  function createExerciseCard(exercise) {
    const card = document.createElement('article');
    card.className = 'exercise-card';
    card.dataset.exerciseId = exercise.id;

    const completedSets = exercise.sets.filter((set) => set.completed).length;
    const setRows = document.createElement('div');
    setRows.className = 'set-list';
    exercise.sets.forEach((set) => setRows.appendChild(createSetRow(set, exercise.id)));

    card.innerHTML = `
      <div class="exercise-card-header">
        <div class="exercise-title">
          <span class="card-icon"><i data-exercise-icon="default"></i></span>
          <div>
            <h3>${escapeHtml(exercise.name)}</h3>
            <p>${exercise.targetSets} x ${exercise.targetReps} · ${formatWeight(exercise.targetWeightKg)} kg</p>
          </div>
        </div>
        <div class="exercise-card-actions">
          <button class="small-icon-button" type="button" data-action="edit-exercise" data-exercise-id="${exercise.id}" aria-label="Muokkaa ${escapeAttribute(exercise.name)}">
            <i data-app-icon="edit"></i>
          </button>
          <button class="delete-button" type="button" data-action="remove-exercise" data-exercise-id="${exercise.id}" aria-label="Poista ${escapeAttribute(exercise.name)}">
            <i data-app-icon="delete"></i>
          </button>
        </div>
      </div>
      <div class="exercise-card-meta">
        <span>${completedSets} / ${exercise.sets.length} sarjaa tehty</span>
      </div>
    `;
    card.appendChild(setRows);

    return card;
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#039;');
  }

  function escapeAttribute(value) {
    return escapeHtml(value).replaceAll('`', '&#096;');
  }

  function setCurrentExerciseEditFeedback(message, type) {
    setTemplateFeedback(currentExerciseEditFeedback, message, type);
  }

  function getEditingCurrentExercise() {
    if (!editingCurrentExerciseId) {
      return null;
    }

    return currentWorkout.exercises.find((exercise) => exercise.id === editingCurrentExerciseId) || null;
  }

  function syncCurrentExerciseEditDraftFromInputs() {
    if (!currentExerciseEditDraft) {
      return;
    }

    if (currentExerciseEditNameInput) {
      currentExerciseEditDraft.name = currentExerciseEditNameInput.value;
    }

    if (!currentSetEditList) {
      return;
    }

    currentSetEditList.querySelectorAll('[data-current-set-field]').forEach((input) => {
      const set = currentExerciseEditDraft.sets.find((item) => item.id === input.dataset.currentSetId);
      if (!set) {
        return;
      }

      if (input.dataset.currentSetField === 'weightKg') {
        set.weightKg = parseWeightInput(input.value);
        return;
      }

      set.reps = parseIntegerInput(input.value);
    });
  }

  function validateCurrentExerciseEditDraft(draft) {
    const name = String(draft && draft.name ? draft.name : '').trim();

    if (!name) {
      return { error: 'Anna liikkeelle nimi.' };
    }

    if (!draft.sets.length) {
      return { error: 'Liikkeessä pitää olla vähintään yksi sarja.' };
    }

    for (const set of draft.sets) {
      if (!Number.isInteger(set.reps) || set.reps < 1) {
        return { error: 'Toistojen määrän pitää olla jokaisessa sarjassa vähintään 1.' };
      }

      if (!Number.isFinite(set.weightKg) || set.weightKg < 0) {
        return { error: 'Painon pitää olla jokaisessa sarjassa 0 tai suurempi.' };
      }
    }

    return {
      exercise: {
        ...draft,
        name,
        sets: renumberSets(draft.sets)
      }
    };
  }

  function renderCurrentExerciseEditView(exercise) {
    if (!currentExerciseEditDraft || currentExerciseEditDraft.id !== exercise.id) {
      currentExerciseEditDraft = cloneCurrentExerciseForEdit(exercise);
      currentExerciseEditDraft.sets = renumberSets(currentExerciseEditDraft.sets);
    }

    if (currentExerciseEditHeading) {
      currentExerciseEditHeading.textContent = currentExerciseEditDraft.name || 'Liike';
    }

    if (currentExerciseEditNameInput) {
      currentExerciseEditNameInput.value = currentExerciseEditDraft.name || '';
    }

    if (currentSetEditList) {
      currentSetEditList.replaceChildren();
      const canRemove = currentExerciseEditDraft.sets.length > 1;
      currentExerciseEditDraft.sets.forEach((set) => {
        currentSetEditList.appendChild(createCurrentSetEditRow(set, canRemove));
      });
    }
  }

  function renderTodayView() {
    const { completedSets, totalSets, progressPercentage } = getWorkoutProgress();
    const editingExercise = getEditingCurrentExercise();

    if (editingCurrentExerciseId && !editingExercise) {
      editingCurrentExerciseId = null;
      currentExerciseEditDraft = null;
    }

    const showExerciseEdit = Boolean(getEditingCurrentExercise());

    [todayMainHero, todayTemplatePanel, exerciseForm, todayMainExercises, todayFinishPanel].forEach((element) => {
      if (element) {
        element.hidden = showExerciseEdit;
      }
    });

    if (currentExerciseEditView) {
      currentExerciseEditView.hidden = !showExerciseEdit;
    }

    if (todayWorkoutTitle) {
      todayWorkoutTitle.textContent = currentWorkout.title;
    }

    if (todayWorkoutDate) {
      todayWorkoutDate.textContent = currentWorkout.workoutDate;
    }

    if (todayProgressCount) {
      todayProgressCount.textContent = `${completedSets} / ${totalSets}`;
    }

    if (todayProgressBar) {
      todayProgressBar.style.width = `${progressPercentage}%`;
    }

    if (todayExerciseCount) {
      todayExerciseCount.textContent = getExerciseCountText(currentWorkout.exercises.length);
    }

    if (todayEmptyState) {
      todayEmptyState.hidden = currentWorkout.exercises.length > 0;
    }

    renderTodayTemplatePanel();

    if (exerciseList) {
      exerciseList.replaceChildren();
      currentWorkout.exercises.forEach((exercise) => {
        exerciseList.appendChild(createExerciseCard(exercise));
      });
    }

    const currentEditingExercise = getEditingCurrentExercise();
    if (currentEditingExercise) {
      renderCurrentExerciseEditView(currentEditingExercise);
    }

    applyIconMappings();

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  function createHistoryRow(entry) {
    const exerciseCount = Array.isArray(entry.exercises) ? entry.exercises.length : 0;
    const completedSets = getSafeNumber(entry.completedSets);
    const totalSets = getSafeNumber(entry.totalSets);
    const row = document.createElement('button');
    row.className = 'history-row';
    row.type = 'button';
    row.dataset.historyId = entry.historyId;
    row.innerHTML = `
      <span class="card-icon"><i data-app-icon="history"></i></span>
      <span class="history-row-main">
        <strong>${escapeHtml(entry.title || 'Treeni')}</strong>
        <span>${escapeHtml(entry.completedDate || entry.workoutDate || '-')}</span>
        <small>${getHistoryExerciseCountText(exerciseCount)} · ${completedSets} / ${totalSets} sarjaa</small>
      </span>
      <span class="status-badge">${getCompletionStatusText(entry.completionStatus)}</span>
      <i class="card-arrow" data-app-icon="forward"></i>
    `;

    return row;
  }

  function createHistorySetRow(set) {
    const row = document.createElement('div');
    row.className = `history-set-row${set.completed ? ' is-completed' : ''}`;
    row.innerHTML = `
      <span class="set-status"><i data-app-icon="${set.completed ? 'complete' : 'sets'}"></i></span>
      <span>Sarja ${escapeHtml(set.setNumber || '-')}</span>
      <span>${escapeHtml(getSafeNumber(set.reps))} toistoa</span>
      <strong>${formatWeight(getSafeNumber(set.weightKg))} kg</strong>
      <em>${set.completed ? 'Tehty' : 'Ei tehty'}</em>
    `;

    return row;
  }

  function createHistoryExerciseCard(exercise) {
    const card = document.createElement('article');
    card.className = 'history-exercise-card';
    const sets = Array.isArray(exercise.sets) ? exercise.sets : [];
    const completedSets = sets.filter((set) => set.completed).length;
    const setList = document.createElement('div');
    setList.className = 'history-set-list';
    sets.forEach((set) => setList.appendChild(createHistorySetRow(set)));

    card.innerHTML = `
      <div class="exercise-card-header">
        <div class="exercise-title">
          <span class="card-icon"><i data-exercise-icon="default"></i></span>
          <div>
            <h3>${escapeHtml(exercise.name || 'Liike')}</h3>
            <p>${completedSets} / ${sets.length} sarjaa tehty</p>
          </div>
        </div>
      </div>
    `;
    card.appendChild(setList);

    return card;
  }

  function createTemplateRow(template) {
    const exerciseCount = Array.isArray(template.exercises) ? template.exercises.length : 0;
    const duration = getSafeNumber(template.estimatedDurationMinutes, calculateEstimatedDurationMinutes(template.exercises || []));
    const row = document.createElement('button');
    row.className = 'template-row';
    row.type = 'button';
    row.dataset.templateId = template.templateId;
    row.innerHTML = `
      <span class="card-icon"><i data-app-icon="templates"></i></span>
      <span class="template-row-main">
        <strong>${escapeHtml(template.name || 'Treenipohja')}</strong>
        <span>${getHistoryExerciseCountText(exerciseCount)}</span>
        <small>Arvioitu kesto ${duration} min</small>
      </span>
      <i class="card-arrow" data-app-icon="forward"></i>
    `;

    return row;
  }

  function getAvailableWorkoutTemplates() {
    return loadWorkoutTemplates().filter((template) => template && template.templateId);
  }

  function createTemplateStartExerciseRow(exercise) {
    const row = document.createElement('div');
    const sets = getSafeNumber(exercise.targetSets);
    const reps = getSafeNumber(exercise.targetReps);
    const weight = getSafeNumber(exercise.targetWeightKg);

    row.className = 'template-start-exercise';
    row.innerHTML = `
      <span>${escapeHtml(exercise.name || 'Liike')}</span>
      <strong>${sets} x ${reps} · ${formatWeight(weight)} kg</strong>
    `;

    return row;
  }

  function renderTodayTemplateSummary(template) {
    const exercises = Array.isArray(template.exercises) ? template.exercises : [];
    const duration = getSafeNumber(template.estimatedDurationMinutes, calculateEstimatedDurationMinutes(exercises));

    if (todayTemplateSummaryTitle) {
      todayTemplateSummaryTitle.textContent = template.name || 'Treenipohja';
    }

    if (todayTemplateSummaryMeta) {
      todayTemplateSummaryMeta.textContent = `${getHistoryExerciseCountText(exercises.length)} · ${duration} min`;
    }

    if (todayTemplateSummaryList) {
      todayTemplateSummaryList.replaceChildren();
      exercises.slice(0, 3).forEach((exercise) => {
        todayTemplateSummaryList.appendChild(createTemplateStartExerciseRow(exercise));
      });

      if (exercises.length > 3) {
        const moreRow = document.createElement('p');
        moreRow.className = 'template-start-more';
        moreRow.textContent = `+ ${exercises.length - 3} muuta liikettä`;
        todayTemplateSummaryList.appendChild(moreRow);
      }
    }
  }

  function renderTodayTemplatePanel() {
    const templates = getAvailableWorkoutTemplates();

    if (!selectedTodayTemplateId && currentWorkout.sourceTemplateId) {
      const currentSourceTemplate = templates.find((template) => template.templateId === currentWorkout.sourceTemplateId);
      selectedTodayTemplateId = currentSourceTemplate ? currentSourceTemplate.templateId : '';
    }

    const selectedTemplateExists = templates.some((template) => template.templateId === selectedTodayTemplateId);
    if (!selectedTemplateExists) {
      selectedTodayTemplateId = templates.length > 0 ? templates[0].templateId : '';
    }

    const selectedTemplate = templates.find((template) => template.templateId === selectedTodayTemplateId);

    if (todayTemplateSelect) {
      todayTemplateSelect.replaceChildren();

      if (templates.length === 0) {
        const option = document.createElement('option');
        option.value = '';
        option.textContent = 'Ei tallennettuja pohjia';
        todayTemplateSelect.appendChild(option);
      } else {
        templates.forEach((template) => {
          const option = document.createElement('option');
          option.value = template.templateId;
          option.textContent = template.name || 'Treenipohja';
          todayTemplateSelect.appendChild(option);
        });
      }

      todayTemplateSelect.value = selectedTodayTemplateId;
      todayTemplateSelect.disabled = templates.length === 0;
    }

    if (todayTemplateEmpty) {
      todayTemplateEmpty.hidden = templates.length > 0;
    }

    if (todayTemplateSummary) {
      todayTemplateSummary.hidden = !selectedTemplate;
    }

    if (startTemplateWorkoutButton) {
      startTemplateWorkoutButton.disabled = !selectedTemplate;
    }

    if (selectedTemplate) {
      renderTodayTemplateSummary(selectedTemplate);
    }
  }

  function createTemplateExerciseRow(exercise, options = {}) {
    const row = document.createElement(options.interactive ? 'button' : 'div');
    row.className = 'template-exercise-row';

    if (options.interactive) {
      row.type = 'button';
      row.dataset.draftExerciseId = exercise.id;
      row.setAttribute('aria-label', `Poista ${exercise.name}`);
    }

    row.innerHTML = `
      <span class="card-icon"><i data-exercise-icon="default"></i></span>
      <span class="template-exercise-main">
        <strong>${escapeHtml(exercise.name || 'Liike')}</strong>
        <span>${getSafeNumber(exercise.targetSets)} x ${getSafeNumber(exercise.targetReps)} · ${formatWeight(getSafeNumber(exercise.targetWeightKg))} kg</span>
      </span>
      ${options.interactive ? '<i data-app-icon="delete"></i>' : ''}
    `;

    return row;
  }

  function createTemplateEditExerciseCard(exercise, index) {
    const card = document.createElement('article');
    card.className = 'template-edit-card';
    card.dataset.editExerciseId = exercise.id;
    card.innerHTML = `
      <div class="template-edit-card-header">
        <span class="card-icon"><i data-exercise-icon="default"></i></span>
        <span>
          <strong>${escapeHtml(exercise.name || `Liike ${index + 1}`)}</strong>
          <span>${getSafeNumber(exercise.targetSets)} x ${getSafeNumber(exercise.targetReps)} · ${formatWeight(getSafeNumber(exercise.targetWeightKg))} kg</span>
        </span>
        <button class="delete-button" type="button" data-action="remove-template-edit-exercise" data-edit-exercise-id="${exercise.id}" aria-label="Poista ${escapeAttribute(exercise.name || 'liike')}">
          <i data-app-icon="delete"></i>
        </button>
      </div>
      <div class="template-edit-fields">
        <label class="form-field" for="template-edit-exercise-name-${exercise.id}">
          <span>Liikkeen nimi</span>
          <input id="template-edit-exercise-name-${exercise.id}" data-edit-field="name" data-edit-exercise-id="${exercise.id}" type="text" autocomplete="off" value="${escapeAttribute(exercise.name || '')}">
        </label>
        <div class="form-grid">
          <label class="form-field" for="template-edit-exercise-sets-${exercise.id}">
            <span>Sarjat</span>
            <input id="template-edit-exercise-sets-${exercise.id}" data-edit-field="targetSets" data-edit-exercise-id="${exercise.id}" type="number" inputmode="numeric" min="1" step="1" value="${escapeAttribute(getSafeNumber(exercise.targetSets, 1))}">
          </label>
          <label class="form-field" for="template-edit-exercise-reps-${exercise.id}">
            <span>Toistot</span>
            <input id="template-edit-exercise-reps-${exercise.id}" data-edit-field="targetReps" data-edit-exercise-id="${exercise.id}" type="number" inputmode="numeric" min="1" step="1" value="${escapeAttribute(getSafeNumber(exercise.targetReps, 1))}">
          </label>
          <label class="form-field" for="template-edit-exercise-weight-${exercise.id}">
            <span>Paino (kg)</span>
            <input id="template-edit-exercise-weight-${exercise.id}" data-edit-field="targetWeightKg" data-edit-exercise-id="${exercise.id}" type="number" inputmode="decimal" min="0" step="0.5" value="${escapeAttribute(getSafeNumber(exercise.targetWeightKg, 0))}">
          </label>
        </div>
      </div>
    `;

    return card;
  }

  function renderTemplateList(templates) {
    if (templateCount) {
      templateCount.textContent = getTemplateCountText(templates.length);
    }

    if (templateEmptyState) {
      templateEmptyState.hidden = templates.length > 0;
    }

    if (templateList) {
      templateList.replaceChildren();
      templates.forEach((template) => {
        if (template && template.templateId) {
          templateList.appendChild(createTemplateRow(template));
        }
      });
    }
  }

  function renderTemplateDetail(template) {
    const exercises = Array.isArray(template.exercises) ? template.exercises : [];
    const duration = getSafeNumber(template.estimatedDurationMinutes, calculateEstimatedDurationMinutes(exercises));

    if (templateDetailTitle) {
      templateDetailTitle.textContent = template.name || 'Treenipohja';
    }

    if (templateDetailExerciseCount) {
      templateDetailExerciseCount.textContent = String(exercises.length);
    }

    if (templateDetailDuration) {
      templateDetailDuration.textContent = `${duration} min`;
    }

    if (templateDetailFeedback) {
      templateDetailFeedback.textContent = '';
      templateDetailFeedback.classList.remove('is-warning', 'is-success');
    }

    if (templateDetailList) {
      templateDetailList.replaceChildren();
      exercises.forEach((exercise) => {
        templateDetailList.appendChild(createTemplateExerciseRow(exercise));
      });
    }
  }

  function renderTemplateDraft() {
    templateDraft.name = templateNameInput ? templateNameInput.value : templateDraft.name;

    if (templateDraftCount) {
      templateDraftCount.textContent = getHistoryExerciseCountText(templateDraft.exercises.length);
    }

    if (templateDraftEmpty) {
      templateDraftEmpty.hidden = templateDraft.exercises.length > 0;
    }

    if (templateDraftList) {
      templateDraftList.replaceChildren();
      templateDraft.exercises.forEach((exercise) => {
        templateDraftList.appendChild(createTemplateExerciseRow(exercise, { interactive: true }));
      });
    }

    applyIconMappings();

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  function renderTemplateEditDraft() {
    if (templateEditHeading) {
      templateEditHeading.textContent = templateDraft.name || 'Treenipohja';
    }

    if (templateEditNameInput) {
      templateEditNameInput.value = templateDraft.name || '';
    }

    if (templateEditDraftCount) {
      templateEditDraftCount.textContent = getHistoryExerciseCountText(templateDraft.exercises.length);
    }

    if (templateEditDraftEmpty) {
      templateEditDraftEmpty.hidden = templateDraft.exercises.length > 0;
    }

    if (templateEditList) {
      templateEditList.replaceChildren();
      templateDraft.exercises.forEach((exercise, index) => {
        templateEditList.appendChild(createTemplateEditExerciseCard(exercise, index));
      });
    }

    applyIconMappings();

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  function renderTemplatesView() {
    const templates = loadWorkoutTemplates();
    const selectedTemplate = selectedTemplateId
      ? templates.find((template) => template && template.templateId === selectedTemplateId)
      : null;

    if (selectedTemplateId && !selectedTemplate) {
      selectedTemplateId = null;
      templateViewMode = 'list';
    }

    const showDetail = templateViewMode === 'detail' && Boolean(selectedTemplate);
    const showCreate = templateViewMode === 'create';
    const showEdit = templateViewMode === 'edit' && Boolean(selectedTemplate);

    if (templateListView) {
      templateListView.hidden = showDetail || showCreate || showEdit;
    }

    if (templateDetailView) {
      templateDetailView.hidden = !showDetail;
    }

    if (templateEditView) {
      templateEditView.hidden = !showEdit;
    }

    if (templateCreateView) {
      templateCreateView.hidden = !showCreate;
    }

    if (showDetail) {
      renderTemplateDetail(selectedTemplate);
    } else if (showEdit) {
      renderTemplateEditDraft();
    } else if (showCreate) {
      renderTemplateDraft();
    } else {
      renderTemplateList(templates);
    }

    applyIconMappings();

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  function renderHistoryList(history) {
    if (historyCount) {
      historyCount.textContent = getHistoryCountText(history.length);
    }

    if (historyEmptyState) {
      historyEmptyState.hidden = history.length > 0;
    }

    if (historyList) {
      historyList.replaceChildren();
      history.forEach((entry) => {
        if (entry && entry.historyId) {
          historyList.appendChild(createHistoryRow(entry));
        }
      });
    }
  }

  function renderHistoryDetail(entry) {
    const exercises = Array.isArray(entry.exercises) ? entry.exercises : [];
    const completedSets = getSafeNumber(entry.completedSets);
    const totalSets = getSafeNumber(entry.totalSets);

    if (historyDetailTitle) {
      historyDetailTitle.textContent = entry.title || 'Treeni';
    }

    if (historyDetailDate) {
      historyDetailDate.textContent = entry.completedDate || entry.workoutDate || '-';
    }

    if (historyDetailStatus) {
      historyDetailStatus.textContent = getCompletionStatusText(entry.completionStatus);
    }

    if (historyDetailSets) {
      historyDetailSets.textContent = `${completedSets} / ${totalSets}`;
    }

    if (historyDetailExercises) {
      historyDetailExercises.textContent = String(exercises.length);
    }

    if (historyDetailList) {
      historyDetailList.replaceChildren();
      exercises.forEach((exercise) => {
        historyDetailList.appendChild(createHistoryExerciseCard(exercise));
      });
    }
  }

  function renderHistoryView() {
    const history = loadWorkoutHistory();
    const selectedEntry = selectedHistoryId
      ? history.find((entry) => entry && entry.historyId === selectedHistoryId)
      : null;

    if (selectedHistoryId && !selectedEntry) {
      selectedHistoryId = null;
    }

    const showDetail = Boolean(selectedEntry);

    if (historyListView) {
      historyListView.hidden = showDetail;
    }

    if (historyDetailView) {
      historyDetailView.hidden = !showDetail;
    }

    if (showDetail) {
      renderHistoryDetail(selectedEntry);
    } else {
      renderHistoryList(history);
    }

    applyIconMappings();

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  function parseExerciseForm(formData) {
    const name = String(formData.get('name') || '').trim();
    const sets = Number.parseInt(formData.get('sets'), 10);
    const reps = Number.parseInt(formData.get('reps'), 10);
    const weight = Number.parseFloat(String(formData.get('weight')).replace(',', '.'));

    if (!name) {
      return { error: 'Anna liikkeelle nimi.' };
    }

    if (!Number.isInteger(sets) || sets < 1) {
      return { error: 'Sarjojen määrän pitää olla vähintään 1.' };
    }

    if (!Number.isInteger(reps) || reps < 1) {
      return { error: 'Toistojen määrän pitää olla vähintään 1.' };
    }

    if (!Number.isFinite(weight) || weight < 0) {
      return { error: 'Painon pitää olla 0 tai suurempi.' };
    }

    return {
      exercise: {
        id: createId(),
        name,
        targetSets: sets,
        targetReps: reps,
        targetWeightKg: weight,
        sets: Array.from({ length: sets }, (_, index) => ({
          id: createId(),
          setNumber: index + 1,
          reps,
          weightKg: weight,
          completed: false,
          completedAt: null
        })),
        createdAt: new Date().toISOString()
      }
    };
  }

  function parseIntegerInput(value) {
    const rawValue = String(value ?? '').trim();
    const number = Number(rawValue);
    return rawValue && Number.isInteger(number) ? number : NaN;
  }

  function parseWeightInput(value) {
    const rawValue = String(value ?? '').trim().replace(',', '.');
    return rawValue ? Number(rawValue) : NaN;
  }

  function parseTemplateExerciseForm() {
    const name = String(templateExerciseNameInput.value || '').trim();
    const sets = Number.parseInt(templateExerciseSetsInput.value, 10);
    const reps = Number.parseInt(templateExerciseRepsInput.value, 10);
    const weight = Number.parseFloat(String(templateExerciseWeightInput.value).replace(',', '.'));

    if (!name) {
      return { error: 'Anna liikkeelle nimi.' };
    }

    if (!Number.isInteger(sets) || sets < 1) {
      return { error: 'Sarjojen määrän pitää olla vähintään 1.' };
    }

    if (!Number.isInteger(reps) || reps < 1) {
      return { error: 'Toistojen määrän pitää olla vähintään 1.' };
    }

    if (!Number.isFinite(weight) || weight < 0) {
      return { error: 'Painon pitää olla 0 tai suurempi.' };
    }

    return {
      exercise: {
        id: createId(),
        name,
        targetSets: sets,
        targetReps: reps,
        targetWeightKg: weight,
        order: templateDraft.exercises.length + 1
      }
    };
  }

  function parseTemplateEditExerciseForm() {
    const name = String(templateEditExerciseNameInput.value || '').trim();
    const sets = parseIntegerInput(templateEditExerciseSetsInput.value);
    const reps = parseIntegerInput(templateEditExerciseRepsInput.value);
    const weight = parseWeightInput(templateEditExerciseWeightInput.value);

    if (!name) {
      return { error: 'Anna liikkeelle nimi.' };
    }

    if (!Number.isInteger(sets) || sets < 1) {
      return { error: 'Sarjojen määrän pitää olla vähintään 1.' };
    }

    if (!Number.isInteger(reps) || reps < 1) {
      return { error: 'Toistojen määrän pitää olla vähintään 1.' };
    }

    if (!Number.isFinite(weight) || weight < 0) {
      return { error: 'Painon pitää olla 0 tai suurempi.' };
    }

    return {
      exercise: {
        id: createId(),
        name,
        targetSets: sets,
        targetReps: reps,
        targetWeightKg: weight,
        order: templateDraft.exercises.length + 1
      }
    };
  }

  function resetTemplateEditExerciseFields() {
    templateEditExerciseNameInput.value = '';
    templateEditExerciseSetsInput.value = '3';
    templateEditExerciseRepsInput.value = '8';
    templateEditExerciseWeightInput.value = '0';
    templateEditExerciseNameInput.focus();
  }

  function syncTemplateEditDraftFromInputs() {
    if (templateEditNameInput) {
      templateDraft.name = templateEditNameInput.value;
    }

    if (!templateEditList) {
      return;
    }

    templateEditList.querySelectorAll('[data-edit-field]').forEach((input) => {
      const exercise = templateDraft.exercises.find((item) => item.id === input.dataset.editExerciseId);
      if (!exercise) {
        return;
      }

      if (input.dataset.editField === 'name') {
        exercise.name = input.value;
        return;
      }

      if (input.dataset.editField === 'targetWeightKg') {
        exercise.targetWeightKg = parseWeightInput(input.value);
        return;
      }

      exercise[input.dataset.editField] = parseIntegerInput(input.value);
    });
  }

  function validateTemplateDraft(draft) {
    const name = String(draft.name || '').trim();

    if (!name) {
      return { error: 'Anna treenipohjalle nimi.' };
    }

    if (draft.exercises.length === 0) {
      return { error: 'Lisää vähintään yksi liike ennen tallennusta.' };
    }

    for (const exercise of draft.exercises) {
      if (!String(exercise.name || '').trim()) {
        return { error: 'Anna jokaiselle liikkeelle nimi.' };
      }

      if (!Number.isInteger(exercise.targetSets) || exercise.targetSets < 1) {
        return { error: 'Sarjojen määrän pitää olla jokaisessa liikkeessä vähintään 1.' };
      }

      if (!Number.isInteger(exercise.targetReps) || exercise.targetReps < 1) {
        return { error: 'Toistojen määrän pitää olla jokaisessa liikkeessä vähintään 1.' };
      }

      if (!Number.isFinite(exercise.targetWeightKg) || exercise.targetWeightKg < 0) {
        return { error: 'Painon pitää olla jokaisessa liikkeessä 0 tai suurempi.' };
      }
    }

    return {
      template: {
        name,
        exercises: draft.exercises.map((exercise, index) => ({
          id: exercise.id || createId(),
          name: String(exercise.name || '').trim(),
          targetSets: exercise.targetSets,
          targetReps: exercise.targetReps,
          targetWeightKg: exercise.targetWeightKg,
          order: index + 1
        }))
      }
    };
  }

  function resetTemplateExerciseFields() {
    templateExerciseNameInput.value = '';
    templateExerciseSetsInput.value = '3';
    templateExerciseRepsInput.value = '8';
    templateExerciseWeightInput.value = '0';
    templateExerciseNameInput.focus();
  }

  function setTemplateFeedback(element, message, type) {
    if (!element) {
      return;
    }

    element.textContent = message;
    element.classList.toggle('is-warning', type === 'warning');
    element.classList.toggle('is-success', type === 'success');
  }

  function handleAddTemplateExercise() {
    const parsed = parseTemplateExerciseForm();
    if (parsed.error) {
      templateExerciseError.textContent = parsed.error;
      return;
    }

    templateExerciseError.textContent = '';
    templateDraft.exercises.push(parsed.exercise);
    renderTemplateDraft();
    resetTemplateExerciseFields();
  }

  function handleAddTemplateEditExercise() {
    const parsed = parseTemplateEditExerciseForm();
    if (parsed.error) {
      templateEditExerciseError.textContent = parsed.error;
      return;
    }

    templateEditExerciseError.textContent = '';
    syncTemplateEditDraftFromInputs();
    templateDraft.exercises.push(parsed.exercise);
    renderTemplateEditDraft();
    resetTemplateEditExerciseFields();
  }

  function startTemplateEdit(template) {
    templateDraft = createTemplateDraftFromTemplate(template);
    editingTemplateOriginal = getTemplateDraftSignature(templateDraft);
    templateViewMode = 'edit';
    setTemplateFeedback(templateEditFeedback, '', null);
    if (templateEditExerciseError) {
      templateEditExerciseError.textContent = '';
    }
    renderTemplatesView();
    if (templateEditNameInput) {
      templateEditNameInput.focus();
    }
  }

  function handleTemplateSubmit(event) {
    event.preventDefault();

    const name = String(templateNameInput.value || '').trim();
    templateDraft.name = name;

    if (!name) {
      setTemplateFeedback(templateFormFeedback, 'Anna treenipohjalle nimi.', 'warning');
      return;
    }

    if (templateDraft.exercises.length === 0) {
      setTemplateFeedback(templateFormFeedback, 'Lisää vähintään yksi liike ennen tallennusta.', 'warning');
      return;
    }

    const now = new Date();
    const template = {
      schemaVersion: 1,
      templateId: createId(),
      name,
      estimatedDurationMinutes: calculateEstimatedDurationMinutes(templateDraft.exercises),
      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),
      exercises: templateDraft.exercises.map((exercise, index) => ({
        id: exercise.id,
        name: exercise.name,
        targetSets: exercise.targetSets,
        targetReps: exercise.targetReps,
        targetWeightKg: exercise.targetWeightKg,
        order: index + 1
      }))
    };

    const templates = loadWorkoutTemplates();
    templates.unshift(template);
    saveWorkoutTemplates(templates);

    selectedTemplateId = template.templateId;
    templateViewMode = 'detail';
    templateDraft = createEmptyTemplateDraft();
    templateForm.reset();
    setTemplateFeedback(templateFormFeedback, '', null);
    renderTemplatesView();
  }

  function handleTemplateEditSubmit(event) {
    event.preventDefault();
    syncTemplateEditDraftFromInputs();

    const validated = validateTemplateDraft(templateDraft);
    if (validated.error) {
      setTemplateFeedback(templateEditFeedback, validated.error, 'warning');
      return;
    }

    const templates = loadWorkoutTemplates();
    const templateIndex = templates.findIndex((template) => template.templateId === templateDraft.templateId);
    if (templateIndex === -1) {
      setTemplateFeedback(templateEditFeedback, 'Treenipohjaa ei löytynyt. Palaa listaan ja avaa pohja uudelleen.', 'warning');
      return;
    }

    const now = new Date();
    const previousTemplate = templates[templateIndex];
    const updatedTemplate = {
      ...previousTemplate,
      schemaVersion: previousTemplate.schemaVersion || templateDraft.schemaVersion || 1,
      templateId: previousTemplate.templateId,
      name: validated.template.name,
      estimatedDurationMinutes: calculateEstimatedDurationMinutes(validated.template.exercises),
      createdAt: previousTemplate.createdAt || templateDraft.createdAt || now.toISOString(),
      updatedAt: now.toISOString(),
      exercises: validated.template.exercises
    };

    templates[templateIndex] = updatedTemplate;
    saveWorkoutTemplates(templates);

    selectedTemplateId = updatedTemplate.templateId;
    templateDraft = createEmptyTemplateDraft();
    editingTemplateOriginal = '';
    templateViewMode = 'detail';
    renderTemplatesView();
    setTemplateFeedback(templateDetailFeedback, 'Treenipohja päivitetty.', 'success');
  }

  function handleExerciseSubmit(event) {
    event.preventDefault();

    const parsed = parseExerciseForm(new FormData(exerciseForm));
    if (parsed.error) {
      exerciseFormError.textContent = parsed.error;
      return;
    }

    exerciseFormError.textContent = '';
    currentWorkout.exercises.push(parsed.exercise);
    saveCurrentWorkout();
    renderTodayView();
    exerciseForm.reset();
    exerciseForm.elements.sets.value = '3';
    exerciseForm.elements.reps.value = '8';
    exerciseForm.elements.weight.value = '0';
    exerciseForm.elements.name.focus();
  }

  function setWorkoutFeedback(message, type) {
    if (!workoutFeedback) {
      return;
    }

    workoutFeedback.textContent = message;
    workoutFeedback.classList.toggle('is-warning', type === 'warning');
    workoutFeedback.classList.toggle('is-success', type === 'success');
  }

  function openWorkoutTitleEdit() {
    if (!workoutTitleForm || !workoutTitleInput) {
      return;
    }

    workoutTitleInput.value = currentWorkout.title || '';
    if (workoutTitleError) {
      workoutTitleError.textContent = '';
    }
    workoutTitleForm.hidden = false;
    workoutTitleInput.focus();
  }

  function closeWorkoutTitleEdit() {
    if (workoutTitleForm) {
      workoutTitleForm.hidden = true;
    }

    if (workoutTitleError) {
      workoutTitleError.textContent = '';
    }
  }

  function handleWorkoutTitleSubmit(event) {
    event.preventDefault();

    const title = String(workoutTitleInput.value || '').trim();
    if (!title) {
      if (workoutTitleError) {
        workoutTitleError.textContent = 'Anna treenille nimi.';
      }
      return;
    }

    currentWorkout.title = title;
    saveCurrentWorkout();
    closeWorkoutTitleEdit();
    renderTodayView();
    setWorkoutFeedback('Treenin nimi päivitetty.', 'success');
  }

  function startCurrentExerciseEdit(exercise) {
    editingCurrentExerciseId = exercise.id;
    currentExerciseEditDraft = cloneCurrentExerciseForEdit(exercise);
    currentExerciseEditDraft.sets = renumberSets(currentExerciseEditDraft.sets);
    setCurrentExerciseEditFeedback('', null);
    renderTodayView();

    if (currentExerciseEditNameInput) {
      currentExerciseEditNameInput.focus();
    }
  }

  function closeCurrentExerciseEdit() {
    editingCurrentExerciseId = null;
    currentExerciseEditDraft = null;
    setCurrentExerciseEditFeedback('', null);
    renderTodayView();
  }

  function handleAddCurrentSet() {
    if (!currentExerciseEditDraft) {
      return;
    }

    syncCurrentExerciseEditDraftFromInputs();
    const hasInvalidSet = currentExerciseEditDraft.sets.some((set) => (
      !Number.isInteger(set.reps) ||
      set.reps < 1 ||
      !Number.isFinite(set.weightKg) ||
      set.weightKg < 0
    ));

    if (hasInvalidSet) {
      setCurrentExerciseEditFeedback('Korjaa sarjojen tiedot ennen uuden sarjan lisäämistä.', 'warning');
      return;
    }

    const lastSet = currentExerciseEditDraft.sets.at(-1);
    const reps = lastSet ? lastSet.reps : getSafeNumber(currentExerciseEditDraft.targetReps, 1);
    const weightKg = lastSet ? lastSet.weightKg : getSafeNumber(currentExerciseEditDraft.targetWeightKg, 0);
    currentExerciseEditDraft.sets.push({
      id: createId(),
      setNumber: currentExerciseEditDraft.sets.length + 1,
      reps,
      weightKg,
      completed: false,
      completedAt: null
    });
    currentExerciseEditDraft.sets = renumberSets(currentExerciseEditDraft.sets);
    setCurrentExerciseEditFeedback('', null);
    renderCurrentExerciseEditView(currentExerciseEditDraft);
    applyIconMappings();

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  function handleCurrentSetEditListClick(event) {
    const removeButton = event.target.closest('[data-action="remove-current-set"]');
    if (!removeButton || !currentExerciseEditDraft) {
      return;
    }

    if (currentExerciseEditDraft.sets.length <= 1) {
      setCurrentExerciseEditFeedback('Liikkeessä pitää olla vähintään yksi sarja.', 'warning');
      return;
    }

    syncCurrentExerciseEditDraftFromInputs();
    const hasInvalidSet = currentExerciseEditDraft.sets.some((set) => (
      !Number.isInteger(set.reps) ||
      set.reps < 1 ||
      !Number.isFinite(set.weightKg) ||
      set.weightKg < 0
    ));

    if (hasInvalidSet) {
      setCurrentExerciseEditFeedback('Korjaa sarjojen tiedot ennen sarjan poistamista.', 'warning');
      return;
    }

    currentExerciseEditDraft.sets = renumberSets(
      currentExerciseEditDraft.sets.filter((set) => set.id !== removeButton.dataset.currentSetId)
    );
    setCurrentExerciseEditFeedback('', null);
    renderCurrentExerciseEditView(currentExerciseEditDraft);
    applyIconMappings();

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  function handleCurrentExerciseEditSubmit(event) {
    event.preventDefault();

    if (!currentExerciseEditDraft) {
      return;
    }

    syncCurrentExerciseEditDraftFromInputs();
    const validated = validateCurrentExerciseEditDraft(currentExerciseEditDraft);
    if (validated.error) {
      setCurrentExerciseEditFeedback(validated.error, 'warning');
      return;
    }

    const exerciseIndex = currentWorkout.exercises.findIndex((exercise) => exercise.id === editingCurrentExerciseId);
    if (exerciseIndex === -1) {
      setCurrentExerciseEditFeedback('Liikettä ei löytynyt. Palaa päänäkymään ja avaa liike uudelleen.', 'warning');
      return;
    }

    const updatedExercise = {
      ...currentWorkout.exercises[exerciseIndex],
      name: validated.exercise.name,
      sets: validated.exercise.sets
    };
    updateExerciseTargetsFromSets(updatedExercise);
    currentWorkout.exercises[exerciseIndex] = updatedExercise;
    saveCurrentWorkout();
    closeCurrentExerciseEdit();
    setWorkoutFeedback('Liike päivitetty.', 'success');
  }

  function deleteCurrentExerciseFromEdit() {
    if (!editingCurrentExerciseId) {
      return;
    }

    const shouldDelete = window.confirm('Haluatko varmasti poistaa tämän liikkeen?');
    if (!shouldDelete) {
      setCurrentExerciseEditFeedback('Liikettä ei poistettu.', 'warning');
      return;
    }

    currentWorkout.exercises = currentWorkout.exercises.filter((exercise) => exercise.id !== editingCurrentExerciseId);
    saveCurrentWorkout();
    editingCurrentExerciseId = null;
    currentExerciseEditDraft = null;
    setCurrentExerciseEditFeedback('', null);
    renderTodayView();
    setWorkoutFeedback('Liike poistettu.', 'success');
  }

  function handleFinishWorkout() {
    const { completedSets, totalSets } = getWorkoutProgress();

    if (currentWorkout.exercises.length === 0) {
      setWorkoutFeedback('Lisää vähintään yksi liike ennen treenin päättämistä.', 'warning');
      return;
    }

    if (completedSets < totalSets) {
      const shouldSave = window.confirm('Treenissä on keskeneräisiä sarjoja. Haluatko silti päättää treenin ja tallentaa sen historiaan?');
      if (!shouldSave) {
        setWorkoutFeedback('Treeniä ei tallennettu. Voit jatkaa sarjojen merkitsemistä.', 'warning');
        return;
      }
    }

    const history = loadWorkoutHistory();
    history.unshift(createHistorySnapshot());
    saveWorkoutHistory(history);

    currentWorkout = createDefaultWorkout();
    saveCurrentWorkout();
    renderTodayView();
    renderHistoryView();
    renderProgressView();
    setWorkoutFeedback('Treeni tallennettu historiaan.', 'success');
  }

  function selectTemplateAsCurrentWorkout(template) {
    if (currentWorkout.exercises.length > 0) {
      const shouldReplace = window.confirm('Nykyinen treeni korvataan valitulla treenipohjalla. Jatketaanko?');
      if (!shouldReplace) {
        setTemplateFeedback(todayTemplateFeedback, 'Nykyistä treeniä ei korvattu.', 'warning');
        return;
      }
    }

    currentWorkout = createWorkoutFromTemplate(template);
    selectedTodayTemplateId = template.templateId;
    saveCurrentWorkout();
    renderTodayView();
    setTemplateFeedback(todayTemplateFeedback, 'Treenipohja aloitettu päivän treeniksi.', 'success');
    setWorkoutFeedback('Treenipohja aloitettu päivän treeniksi.', 'success');
  }

  function deleteSelectedTemplate() {
    if (!selectedTemplateId) {
      return;
    }

    const shouldDelete = window.confirm('Haluatko varmasti poistaa treenipohjan?');
    if (!shouldDelete) {
      setTemplateFeedback(templateDetailFeedback, 'Treenipohjaa ei poistettu.', 'warning');
      return;
    }

    const templates = loadWorkoutTemplates().filter((template) => template.templateId !== selectedTemplateId);
    saveWorkoutTemplates(templates);
    selectedTemplateId = null;
    templateViewMode = 'list';
    renderTemplatesView();
  }

  function deleteSelectedHistoryWorkout() {
    if (!selectedHistoryId) {
      return;
    }

    const shouldDelete = window.confirm('Haluatko varmasti poistaa tämän treenin historiasta?');
    if (!shouldDelete) {
      return;
    }

    const history = loadWorkoutHistory().filter((entry) => entry && entry.historyId !== selectedHistoryId);
    saveWorkoutHistory(history);
    selectedHistoryId = null;
    renderHistoryView();
    renderProgressView();
  }

  function handleExerciseListClick(event) {
    const actionButton = event.target.closest('[data-action]');
    if (!actionButton) {
      return;
    }

    const exerciseId = actionButton.dataset.exerciseId;
    const exercise = currentWorkout.exercises.find((item) => item.id === exerciseId);
    if (!exercise) {
      return;
    }

    if (actionButton.dataset.action === 'edit-exercise') {
      startCurrentExerciseEdit(exercise);
      return;
    }

    if (actionButton.dataset.action === 'toggle-set') {
      const set = exercise.sets.find((item) => item.id === actionButton.dataset.setId);
      if (!set) {
        return;
      }

      set.completed = !set.completed;
      set.completedAt = set.completed ? new Date().toISOString() : null;
      saveCurrentWorkout();
      renderTodayView();
      return;
    }

    if (actionButton.dataset.action === 'remove-exercise') {
      currentWorkout.exercises = currentWorkout.exercises.filter((item) => item.id !== exerciseId);
      saveCurrentWorkout();
      renderTodayView();
    }
  }

  function activateTab(tabId) {
    panels.forEach((panel) => {
      const isActive = panel.id === tabId;
      panel.classList.toggle('is-active', isActive);
      panel.setAttribute('aria-hidden', String(!isActive));

      if (isActive && viewTitle) {
        viewTitle.textContent = panel.dataset.title || 'Salibuddy';
      }
    });

    navItems.forEach((item) => {
      const isActive = item.dataset.tab === tabId;
      item.classList.toggle('is-active', isActive);
      item.setAttribute('aria-selected', String(isActive));
    });

    if (window.lucide) {
      window.lucide.createIcons();
    }

    if (tabId === 'tab-history') {
      renderHistoryView();
    }

    if (tabId === 'tab-today') {
      renderTodayView();
    }

    if (tabId === 'tab-templates') {
      renderTemplatesView();
    }

    if (tabId === 'tab-progress') {
      renderProgressView();
    }
  }

  function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('sw.js').catch(() => {
        // The app still works as a normal static page if registration fails.
      });
    }
  }

  navItems.forEach((item) => {
    item.addEventListener('click', () => {
      activateTab(item.dataset.tab);
    });
  });

  document.addEventListener('focusin', (event) => {
    if (isTextEntryElement(event.target)) {
      window.clearTimeout(textEntryFocusTimer);
      setTextEntryState(true);
    }
  });

  document.addEventListener('focusout', scheduleTextEntryStateUpdate);

  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', scheduleTextEntryStateUpdate);
    window.visualViewport.addEventListener('scroll', scheduleTextEntryStateUpdate);
  }

  if (exerciseForm) {
    exerciseForm.addEventListener('submit', handleExerciseSubmit);
  }

  if (editWorkoutTitleButton) {
    editWorkoutTitleButton.addEventListener('click', openWorkoutTitleEdit);
  }

  if (workoutTitleForm) {
    workoutTitleForm.addEventListener('submit', handleWorkoutTitleSubmit);
  }

  if (cancelWorkoutTitleEditButton) {
    cancelWorkoutTitleEditButton.addEventListener('click', closeWorkoutTitleEdit);
  }

  if (exerciseList) {
    exerciseList.addEventListener('click', handleExerciseListClick);
  }

  if (todayTemplateSelect) {
    todayTemplateSelect.addEventListener('change', () => {
      selectedTodayTemplateId = todayTemplateSelect.value;
      setTemplateFeedback(todayTemplateFeedback, '', null);
      renderTodayTemplatePanel();
      applyIconMappings();

      if (window.lucide) {
        window.lucide.createIcons();
      }
    });
  }

  if (startTemplateWorkoutButton) {
    startTemplateWorkoutButton.addEventListener('click', () => {
      const selectedTemplate = getAvailableWorkoutTemplates()
        .find((template) => template.templateId === selectedTodayTemplateId);

      if (!selectedTemplate) {
        setTemplateFeedback(todayTemplateFeedback, 'Valitse treenipohja ennen aloitusta.', 'warning');
        return;
      }

      selectTemplateAsCurrentWorkout(selectedTemplate);
    });
  }

  if (currentExerciseEditBackButton) {
    currentExerciseEditBackButton.addEventListener('click', closeCurrentExerciseEdit);
  }

  if (cancelCurrentExerciseEditButton) {
    cancelCurrentExerciseEditButton.addEventListener('click', closeCurrentExerciseEdit);
  }

  if (deleteCurrentExerciseButton) {
    deleteCurrentExerciseButton.addEventListener('click', deleteCurrentExerciseFromEdit);
  }

  if (currentExerciseEditForm) {
    currentExerciseEditForm.addEventListener('submit', handleCurrentExerciseEditSubmit);
  }

  if (addCurrentSetButton) {
    addCurrentSetButton.addEventListener('click', handleAddCurrentSet);
  }

  if (currentSetEditList) {
    currentSetEditList.addEventListener('click', handleCurrentSetEditListClick);
  }

  if (finishWorkoutButton) {
    finishWorkoutButton.addEventListener('click', handleFinishWorkout);
  }

  if (historyList) {
    historyList.addEventListener('click', (event) => {
      const row = event.target.closest('[data-history-id]');
      if (!row) {
        return;
      }

      selectedHistoryId = row.dataset.historyId;
      renderHistoryView();
    });
  }

  if (historyBackButton) {
    historyBackButton.addEventListener('click', () => {
      selectedHistoryId = null;
      renderHistoryView();
    });
  }

  if (deleteHistoryWorkoutButton) {
    deleteHistoryWorkoutButton.addEventListener('click', deleteSelectedHistoryWorkout);
  }

  if (createTemplateButton) {
    createTemplateButton.addEventListener('click', () => {
      selectedTemplateId = null;
      templateDraft = createEmptyTemplateDraft();
      templateViewMode = 'create';
      if (templateForm) {
        templateForm.reset();
      }
      setTemplateFeedback(templateFormFeedback, '', null);
      if (templateExerciseError) {
        templateExerciseError.textContent = '';
      }
      renderTemplatesView();
      if (templateNameInput) {
        templateNameInput.focus();
      }
    });
  }

  if (templateList) {
    templateList.addEventListener('click', (event) => {
      const row = event.target.closest('[data-template-id]');
      if (!row) {
        return;
      }

      selectedTemplateId = row.dataset.templateId;
      templateViewMode = 'detail';
      renderTemplatesView();
    });
  }

  if (templateDetailBackButton) {
    templateDetailBackButton.addEventListener('click', () => {
      selectedTemplateId = null;
      templateViewMode = 'list';
      renderTemplatesView();
    });
  }

  if (templateEditBackButton) {
    templateEditBackButton.addEventListener('click', () => {
      if (templateEditDraftHasChanges()) {
        const shouldLeave = window.confirm('Tallentamattomat muutokset hylätään. Jatketaanko?');
        if (!shouldLeave) {
          return;
        }
      }

      templateDraft = createEmptyTemplateDraft();
      editingTemplateOriginal = '';
      templateViewMode = 'detail';
      renderTemplatesView();
    });
  }

  if (templateCreateBackButton) {
    templateCreateBackButton.addEventListener('click', () => {
      if (templateDraftHasContent()) {
        const shouldLeave = window.confirm('Tallentamaton treenipohja hylätään. Jatketaanko?');
        if (!shouldLeave) {
          return;
        }
      }

      templateDraft = createEmptyTemplateDraft();
      templateViewMode = 'list';
      renderTemplatesView();
    });
  }

  if (editTemplateButton) {
    editTemplateButton.addEventListener('click', () => {
      const selectedTemplate = loadWorkoutTemplates().find((template) => template.templateId === selectedTemplateId);
      if (selectedTemplate) {
        startTemplateEdit(selectedTemplate);
      }
    });
  }

  if (templateNameInput) {
    templateNameInput.addEventListener('input', () => {
      templateDraft.name = templateNameInput.value;
    });
  }

  if (templateEditNameInput) {
    templateEditNameInput.addEventListener('input', () => {
      templateDraft.name = templateEditNameInput.value;
    });
  }

  if (templateForm) {
    templateForm.addEventListener('submit', handleTemplateSubmit);
  }

  if (templateEditForm) {
    templateEditForm.addEventListener('submit', handleTemplateEditSubmit);
  }

  if (document.getElementById('add-template-exercise-button')) {
    document.getElementById('add-template-exercise-button').addEventListener('click', handleAddTemplateExercise);
  }

  if (document.getElementById('add-template-edit-exercise-button')) {
    document.getElementById('add-template-edit-exercise-button').addEventListener('click', handleAddTemplateEditExercise);
  }

  if (templateDraftList) {
    templateDraftList.addEventListener('click', (event) => {
      const row = event.target.closest('[data-draft-exercise-id]');
      if (!row) {
        return;
      }

      templateDraft.exercises = templateDraft.exercises
        .filter((exercise) => exercise.id !== row.dataset.draftExerciseId)
        .map((exercise, index) => ({ ...exercise, order: index + 1 }));
      renderTemplateDraft();
    });
  }

  if (templateEditList) {
    templateEditList.addEventListener('input', (event) => {
      const input = event.target.closest('[data-edit-field]');
      if (!input) {
        return;
      }

      const exercise = templateDraft.exercises.find((item) => item.id === input.dataset.editExerciseId);
      if (!exercise) {
        return;
      }

      if (input.dataset.editField === 'name') {
        exercise.name = input.value;
        return;
      }

      if (input.dataset.editField === 'targetWeightKg') {
        exercise.targetWeightKg = parseWeightInput(input.value);
        return;
      }

      exercise[input.dataset.editField] = parseIntegerInput(input.value);
    });

    templateEditList.addEventListener('click', (event) => {
      const removeButton = event.target.closest('[data-action="remove-template-edit-exercise"]');
      if (!removeButton) {
        return;
      }

      syncTemplateEditDraftFromInputs();
      templateDraft.exercises = templateDraft.exercises
        .filter((exercise) => exercise.id !== removeButton.dataset.editExerciseId)
        .map((exercise, index) => ({ ...exercise, order: index + 1 }));
      renderTemplateEditDraft();
    });
  }

  if (deleteTemplateButton) {
    deleteTemplateButton.addEventListener('click', deleteSelectedTemplate);
  }

  if (progressPeriodControl) {
    progressPeriodControl.addEventListener('click', (event) => {
      const button = event.target.closest('[data-progress-period]');
      if (!button) {
        return;
      }

      selectedProgressPeriodDays = Number.parseInt(button.dataset.progressPeriod, 10);
      renderProgressView();
    });
  }

  if (progressExerciseSelect) {
    progressExerciseSelect.addEventListener('change', () => {
      selectedProgressExerciseKey = progressExerciseSelect.value;
      renderProgressView();
    });
  }

  applyIconMappings();
  renderTodayView();
  renderHistoryView();
  renderTemplatesView();
  renderProgressView();

  if (window.lucide) {
    window.lucide.createIcons();
  }

  registerServiceWorker();
})();
