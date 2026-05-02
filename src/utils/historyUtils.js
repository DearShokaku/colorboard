const HISTORY_KEY = 'colorboard_history'
const MAX_HISTORY_SIZE = 10

export function loadHistory() {
  try {
    const history = localStorage.getItem(HISTORY_KEY)
    return history ? JSON.parse(history) : []
  } catch (error) {
    console.error('Failed to load history:', error)
    return []
  }
}

export function saveHistory(history) {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history))
  } catch (error) {
    console.error('Failed to save history:', error)
  }
}

export function addToHistory(gradient, currentHistory = []) {
  const newHistory = [
    {
      ...gradient,
      timestamp: Date.now()
    },
    ...currentHistory
  ].slice(0, MAX_HISTORY_SIZE)
  
  saveHistory(newHistory)
  return newHistory
}

export function clearHistory() {
  localStorage.removeItem(HISTORY_KEY)
  return []
}
