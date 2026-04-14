import React, { useState, useEffect } from 'react'
import { useUsers } from '../hooks/useUsers'

function formatDate(dateStr) {
  if (!dateStr) return '—'
  const d = new Date(dateStr)
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export default function UserDialog() {
  const { selectedUser, clearSelectedUser, updateUserAddress } = useUsers()
  const [address, setAddress] = useState('')

  useEffect(() => {
    if (selectedUser) setAddress(selectedUser.address)
  }, [selectedUser])

  if (!selectedUser) return null

  function handleSave() {
    updateUserAddress(selectedUser.id, address)
    clearSelectedUser()
  }

  function handleOverlayClick(e) {
    if (e.target === e.currentTarget) clearSelectedUser()
  }

  return (
    <div className="dialog-overlay" onClick={handleOverlayClick}>
      <div className="dialog">
        <button className="dialog-close" onClick={clearSelectedUser}>✕</button>

        <div className="dialog-header">
          <div className="dialog-avatar">
            {selectedUser.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 className="dialog-name">{selectedUser.name}</h2>
            <span className="dialog-username">@{selectedUser.username}</span>
          </div>
        </div>

        <div className="dialog-fields">
          <Field label="Username" value={selectedUser.username} mono />
          <Field label="Email" value={selectedUser.email} mono />
          <Field label="Sex" value={selectedUser.sex} />
          <Field label="Birthday" value={formatDate(selectedUser.birthday)} />

          <div className="field">
            <label className="field-label">Address</label>
            <input
              className="field-input"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Enter address"
            />
          </div>
        </div>

        <div className="dialog-actions">
          <button className="btn-cancel" onClick={clearSelectedUser}>
            Cancel
          </button>
          <button className="btn-save" onClick={handleSave}>
            Save
          </button>
        </div>
      </div>
    </div>
  )
}

function Field({ label, value, mono }) {
  return (
    <div className="field">
      <span className="field-label">{label}</span>
      <span className={`field-value${mono ? ' mono' : ''}`}>{value}</span>
    </div>
  )
}
