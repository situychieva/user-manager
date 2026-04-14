import React from 'react'
import { useUsers } from '../hooks/useUsers'

export default function UserTable() {
  const { list, deleteUser, selectUser } = useUsers()

  if (list.length === 0) {
    return (
      <div className="empty-state">
        <span className="empty-icon">◎</span>
        <p>No users yet. Add one to get started.</p>
      </div>
    )
  }

  return (
    <div className="table-wrapper">
      <table className="user-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Username</th>
            <th>Name</th>
            <th>Email</th>
            <th>Address</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {list.map((user, index) => (
            <tr
              key={user.id}
              className="user-row"
              onClick={() => selectUser(user)}
            >
              <td className="row-num">{String(index + 1).padStart(2, '0')}</td>
              <td className="cell-username">
                <span className="username-badge">@{user.username}</span>
              </td>
              <td>{user.name}</td>
              <td className="cell-email">{user.email}</td>
              <td className="cell-address">{user.address}</td>
              <td>
                <button
                  className="btn-delete"
                  onClick={(e) => {
                    e.stopPropagation()
                    deleteUser(user.id)
                  }}
                  title="Delete user"
                >
                  ✕
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
