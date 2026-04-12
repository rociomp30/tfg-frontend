import { api } from 'src/boot/axios'

const AUTH_LOGIN_ENDPOINT = import.meta.env.VITE_AUTH_LOGIN_ENDPOINT || '/auth/login'
const AUTH_REGISTER_ENDPOINT = import.meta.env.VITE_AUTH_REGISTER_ENDPOINT || '/auth/register'

function extractRoleFromToken(token) {
  if (!token) {
    return null
  }

  try {
    const normalizedToken = token.replace(/-/g, '+').replace(/_/g, '/')
    const paddedToken = normalizedToken.padEnd(Math.ceil(normalizedToken.length / 4) * 4, '=')
    const decodedToken = atob(paddedToken)
    const [, , role] = decodedToken.split('|')

    return role ? String(role).toUpperCase() : null
  } catch {
    return null
  }
}

function normalizeUser(payload, fallbackEmail, fallbackRole = null) {
  const source =
    payload.user ||
    payload.usuario ||
    payload.profile ||
    (payload.id || payload.email || payload.name ? payload : null) ||
    {}

  const normalizedRole =
    source.role?.code ||
    source.role?.name ||
    source.role ||
    source.rol?.code ||
    source.rol?.name ||
    source.rol ||
    fallbackRole

  return {
    id: source.id || crypto.randomUUID(),
    email: source.email || fallbackEmail,
    name: source.name || source.nombre || 'Usuario',
    surname: source.surname || source.apellidos || source.lastName || '',
    birthDate: source.birthDate || source.birth_date || null,
    role: normalizedRole ? String(normalizedRole).toUpperCase() : null,
    createdAt: source.createdAt || source.created_at || new Date().toISOString(),
  }
}

export async function loginRequest(credentials) {
  try {
    const response = await api.post(AUTH_LOGIN_ENDPOINT, credentials)
    const payload = response.data?.data || response.data || {}
    const token =
      payload.token || payload.accessToken || payload.access_token || payload.jwt || null
    const tokenRole = extractRoleFromToken(token)

    return {
      token,
      user: normalizeUser(payload, credentials.email, tokenRole),
    }
  } catch (error) {
    if (!error.response) {
      const networkError = new Error(
        'No se pudo conectar con el backend de login. Verifica que la API esté levantada en http://localhost:8080.',
      )
      networkError.code = 'LOGIN_BACKEND_UNAVAILABLE'
      throw networkError
    }

    throw error
  }
}

export async function registerRequest(userData) {
  try {
    const response = await api.post(AUTH_REGISTER_ENDPOINT, userData)
    const payload = response.data?.data || response.data || {}
    const token =
      payload.token || payload.accessToken || payload.access_token || payload.jwt || null
    const tokenRole = extractRoleFromToken(token)

    return {
      token,
      user: normalizeUser(payload, userData.email, tokenRole || userData.role),
    }
  } catch (error) {
    if (!error.response) {
      const networkError = new Error(
        'No se pudo conectar con el backend de registro. Verifica que la API esté levantada en http://localhost:8080.',
      )
      networkError.code = 'REGISTER_BACKEND_UNAVAILABLE'
      throw networkError
    }

    if (error.response?.status === 409) {
      const duplicateError = new Error('Ya existe una cuenta registrada con ese correo.')
      duplicateError.code = 'REMOTE_DUPLICATE_USER'
      throw duplicateError
    }

    throw error
  }
}
