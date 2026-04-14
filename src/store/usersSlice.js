import { createSlice } from '@reduxjs/toolkit'
import { predefinedUsers } from '../data/users'

const usersSlice = createSlice({
  name: 'users',
  initialState: {
    list: predefinedUsers.slice(0, 4), 
    selectedUser: null,
    usedIds: predefinedUsers.slice(0, 4).map((u) => u.id),
  },
  reducers: {
    addUser(state) {
      const remaining = predefinedUsers.filter(
        (u) => !state.usedIds.includes(u.id)
      )
      if (remaining.length === 0) return
      const pick = remaining[Math.floor(Math.random() * remaining.length)]
      state.list.push(pick)
      state.usedIds.push(pick.id)
    },
    deleteUser(state, action) {
      state.list = state.list.filter((u) => u.id !== action.payload)
      if (state.selectedUser?.id === action.payload) {
        state.selectedUser = null
      }
    },
    selectUser(state, action) {
      state.selectedUser = action.payload
    },
    clearSelectedUser(state) {
      state.selectedUser = null
    },
    updateUserAddress(state, action) {
      const { id, address } = action.payload
      const user = state.list.find((u) => u.id === id)
      if (user) user.address = address
      if (state.selectedUser?.id === id) {
        state.selectedUser.address = address
      }
    },
  },
})

export const {
  addUser,
  deleteUser,
  selectUser,
  clearSelectedUser,
  updateUserAddress,
} = usersSlice.actions

export default usersSlice.reducer
