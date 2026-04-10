import { api } from 'src/boot/axios'

const USER_ENDPOINT = import.meta.env.VITE_USERS_ENDPOINT || '/users'

export async function getAllUsers(params = {}) {
  const response = await api.get(USER_ENDPOINT, { params })
  return response.data?.data || response.data
}

export async function getUserById(id) {
  const response = await api.get(`${USER_ENDPOINT}/${id}`)
  return response.data?.data || response.data
}

export async function createUser(user) {
  const response = await api.post(USER_ENDPOINT, user)
  return response.data?.data || response.data
}

export async function updateUser(id, user) {
  const response = await api.put(`${USER_ENDPOINT}/${id}`, user)
  return response.data?.data || response.data
}

export async function deleteUser(id) {
  const response = await api.delete(`${USER_ENDPOINT}/${id}`)
  return response.data?.data || response.data
}
