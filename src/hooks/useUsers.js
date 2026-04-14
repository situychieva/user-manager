import { useDispatch, useSelector } from 'react-redux'
import {
  addUser,
  deleteUser,
  selectUser,
  clearSelectedUser,
  updateUserAddress,
} from '../store/usersSlice'

export function useUsers() {
  const dispatch = useDispatch()
  const list = useSelector((state) => state.users.list)
  const selectedUser = useSelector((state) => state.users.selectedUser)
  const canAddMore = useSelector(
    (state) => state.users.usedIds.length < 10
  )

  return {
    list,
    selectedUser,
    canAddMore,
    addUser: () => dispatch(addUser()),
    deleteUser: (id) => dispatch(deleteUser(id)),
    selectUser: (user) => dispatch(selectUser(user)),
    clearSelectedUser: () => dispatch(clearSelectedUser()),
    updateUserAddress: (id, address) =>
      dispatch(updateUserAddress({ id, address })),
  }
}
