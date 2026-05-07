(function () {
  const appIcons = {
    today: 'house',
    home: 'house',
    templates: 'clipboard-list',
    history: 'history',
    progress: 'chart-line',
    add: 'plus',
    delete: 'trash-2',
    complete: 'check',
    back: 'arrow-left',
    edit: 'pencil',
    exercise: 'dumbbell',
    sets: 'list-checks',
    weight: 'weight',
    time: 'clock',
    calendar: 'calendar-days',
    trend: 'trending-up',
    forward: 'chevron-right'
  };

  const exerciseIcons = {
    chest: 'dumbbell',
    back: 'activity',
    legs: 'footprints',
    shoulders: 'dumbbell',
    arms: 'dumbbell',
    core: 'target',
    cardio: 'heart-pulse',
    stretching: 'accessibility',
    default: 'dumbbell'
  };

  window.getAppIcon = function getAppIcon(name) {
    return appIcons[name] || appIcons.exercise;
  };

  window.getExerciseIcon = function getExerciseIcon(type) {
    return exerciseIcons[type] || exerciseIcons.default;
  };
})();
