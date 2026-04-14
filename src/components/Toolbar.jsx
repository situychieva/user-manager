import React from 'react'
import { useUsers } from '../hooks/useUsers'

export default function Toolbar() {
  const { list, addUser, canAddMore } = useUsers()

  return (
    <div className="toolbar">
      <div className="toolbar-info">
        <span className="user-count">{list.length}</span>
        <span className="user-count-label">
          {list.length === 1 ? 'user' : 'users'}
        </span>
      </div>
      <button
        className="btn-add"
        onClick={addUser}
        disabled={!canAddMore}
        title={!canAddMore ? 'All users added' : 'Add random user'}
      >
        <span className="btn-add-icon">+</span>
        Add User
      </button>
    </div>
  )
}
