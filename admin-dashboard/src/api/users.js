import axios from "axios"

export const fetchUsers = async () => {
  const res = await axios.get("https://jsonplaceholder.typicode.com/users")
  return res.data
}

export const createUser = async (data) => {
  const res = await axios.post("https://jsonplaceholder.typicode.com/users", data)
  return res.data
}

export const updateUser = async ({ id, ...data }) => {
  const res = await axios.put(`https://jsonplaceholder.typicode.com/users/${id}`, data)
  return res.data
}

export const deleteUser = async (id) => {
  await axios.delete(`https://jsonplaceholder.typicode.com/users/${id}`)
  return id
}