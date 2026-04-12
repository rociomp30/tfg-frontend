const SESSION_KEY = 'genetic-tfg-session'

function canUseStorage() {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined'
}

export function loadSession() {
  if (!canUseStorage()) {
    return null
  }

  const rawValue = window.localStorage.getItem(SESSION_KEY)
  return rawValue ? JSON.parse(rawValue) : null
}

export function saveSession(session) {
  if (!canUseStorage()) {
    return
  }

  window.localStorage.setItem(SESSION_KEY, JSON.stringify(session))
}

export function clearSession() {
  if (!canUseStorage()) {
    return
  }

  window.localStorage.removeItem(SESSION_KEY)
}

export function hasActiveSession() {
  return Boolean(loadSession())
}
