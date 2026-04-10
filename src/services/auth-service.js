import { api } from 'src/boot/axios'
import { loadRegisteredUsers } from 'src/utils/session'
import { createUser } from 'src/services/user-service'

const AUTH_LOGIN_ENDPOINT = import.meta.env.VITE_AUTH_LOGIN_ENDPOINT || '/auth/login'
const AUTH_REGISTER_ENDPOINT = import.meta.env.VITE_AUTH_REGISTER_ENDPOINT || '/auth/register'
const AUTH_LOCAL_FALLBACK_ENABLED = import.meta.env.VITE_AUTH_LOCAL_FALLBACK === 'true'

function normalizeUser(payload, fallbackEmail) {
  const source =
    payload.user ||
    payload.usuario ||
    payload.profile ||
    (payload.id || payload.email || payload.name ? payload : null) ||
    {}

  return {
    id: source.id || crypto.randomUUID(),
    email: source.email || fallbackEmail,
    name: source.name || source.nombre || 'Usuario',
    surname: source.surname || source.apellidos || source.lastName || '',
    birthDate: source.birthDate || source.birth_date || null,
    role: source.role || source.rol || 'PATIENT',
    createdAt: source.createdAt || source.created_at || new Date().toISOString(),
  }
}

function buildLocalSession(user) {
  return {
    token: `local-${user.id}`,
    user: normalizeUser(user, user.email),
  }
}

function findRegisteredUser(email, password) {
  return loadRegisteredUsers().find(
    (user) =>
      user.email.toLowerCase() === String(email).trim().toLowerCase() &&
      user.password === password,
  )
}

function shouldUseLocalFallback(error) {
  if (!AUTH_LOCAL_FALLBACK_ENABLED) {
    return false
  }

  const status = error.response?.status
  return !error.response || [404, 405, 501, 502, 503, 504].includes(status)
}

export async function loginRequest(credentials) {
  try {
    const response = await api.post(AUTH_LOGIN_ENDPOINT, credentials)
    const payload = response.data?.data || response.data || {}

    return {
      token:
        payload.token || payload.accessToken || payload.access_token || payload.jwt || null,
      user: normalizeUser(payload, credentials.email),
    }
  } catch (error) {
    if (!error.response) {
      const networkError = new Error(
        'No se pudo conectar con el backend de login. Verifica que la API este levantada en http://localhost:8080.',
      )
      networkError.code = 'LOGIN_BACKEND_UNAVAILABLE'
      throw networkError
    }

    if (!shouldUseLocalFallback(error)) {
      throw error
    }

    const localUser = findRegisteredUser(credentials.email, credentials.password)

    if (localUser) {
      return buildLocalSession(localUser)
    }

    throw error
  }
}

export async function registerRequest(userData) {
  try {
    const response = await api.post(AUTH_REGISTER_ENDPOINT, userData)
    const payload = response.data?.data || response.data || {}

    return {
      token:
        payload.token || payload.accessToken || payload.access_token || payload.jwt || null,
      user: normalizeUser(payload, userData.email),
    }
  } catch (error) {
    if (!error.response) {
      const networkError = new Error(
        'No se pudo conectar con el backend de registro. Verifica que la API este levantada en http://localhost:8080.',
      )
      networkError.code = 'REGISTER_BACKEND_UNAVAILABLE'
      throw networkError
    }

    if (!AUTH_LOCAL_FALLBACK_ENABLED) {
      throw error
    }

    if (error.response?.status === 404 || error.response?.status === 405) {
      try {
        const createdUser = await createUser({
          name: userData.name,
          surname: userData.surname,
          birthDate: userData.birthDate,
          email: userData.email,
          password: userData.password,
          role: userData.role || 'PATIENT',
        })

        return buildLocalSession({
          ...createdUser,
          email: createdUser?.email || userData.email,
          role: createdUser?.role || userData.role || 'PATIENT',
        })
      } catch (usersError) {
        if (!usersError.response) {
          const networkError = new Error(
            'No se pudo conectar con el backend de registro ni con el endpoint de usuarios. Revisa la URL base de la API.',
          )
          networkError.code = 'REGISTER_BACKEND_UNAVAILABLE'
          throw networkError
        }

        throw usersError
      }
    }

    if (error.response?.status === 409) {
      const duplicateError = new Error('Ya existe una cuenta registrada con ese correo.')
      duplicateError.code = 'REMOTE_DUPLICATE_USER'
      throw duplicateError
    }

    throw error
  }
}
