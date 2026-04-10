const SESSION_KEY = 'genetic-tfg-session'
const ANALYSES_KEY = 'genetic-tfg-analyses'
const REGISTERED_USERS_KEY = 'genetic-tfg-users'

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

export function getAuthToken() {
  return loadSession()?.token || null
}

export function loadStoredAnalyses(userEmail) {
  if (!canUseStorage()) {
    return []
  }

  const rawValue = window.localStorage.getItem(ANALYSES_KEY)
  const parsedValue = rawValue ? JSON.parse(rawValue) : {}
  return userEmail ? parsedValue[userEmail] || [] : []
}

export function saveStoredAnalyses(userEmail, analyses) {
  if (!canUseStorage()) {
    return
  }

  const rawValue = window.localStorage.getItem(ANALYSES_KEY)
  const parsedValue = rawValue ? JSON.parse(rawValue) : {}
  parsedValue[userEmail] = analyses
  window.localStorage.setItem(ANALYSES_KEY, JSON.stringify(parsedValue))
}

export function loadRegisteredUsers() {
  if (!canUseStorage()) {
    return []
  }

  const rawValue = window.localStorage.getItem(REGISTERED_USERS_KEY)
  return rawValue ? JSON.parse(rawValue) : []
}

export function saveRegisteredUsers(users) {
  if (!canUseStorage()) {
    return
  }

  window.localStorage.setItem(REGISTERED_USERS_KEY, JSON.stringify(users))
}
