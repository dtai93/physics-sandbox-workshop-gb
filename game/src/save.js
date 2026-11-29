const KEY = 'rivet-ravine.run-stats';

export function readRun(level) {
  try {
    const data = JSON.parse(localStorage.getItem(KEY) || '{}');
    return data[level] || null;
  } catch {
    return null;
  }
}

export function saveRun(level, stats) {
  try {
    const data = JSON.parse(localStorage.getItem(KEY) || '{}');
    const previous = data[level] || null;
    data[level] = stats;
    localStorage.setItem(KEY, JSON.stringify(data));
    return previous;
  } catch {
    return null;
  }
}
