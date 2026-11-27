import { useState } from 'react'
import Modal from './Modal.jsx'
import Input from './Input.jsx'
import Button from './Button.jsx'

// Used for both "create" and "rename". `existing` = other playlist names for the uniqueness check.
export default function PlaylistFormModal({ title, initial = '', existing, onSubmit, onClose }) {
  const [name, setName] = useState(initial)
  const [error, setError] = useState('')

  const submit = (e) => {
    e.preventDefault()
    const value = name.trim()
    if (!value) return setError('Playlist name is required.')
    if (existing.some((n) => n.toLowerCase() === value.toLowerCase()))
      return setError('You already have a playlist with this name.')
    onSubmit(value)
  }

  return (
    <Modal title={title} onClose={onClose}>
      <form onSubmit={submit} noValidate>
        <Input label="Playlist name" value={name} autoFocus maxLength={40} error={error}
          onChange={(e) => { setName(e.target.value); setError('') }} placeholder="e.g. Morning run" />
        <div className="mt-5 flex justify-end gap-2">
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button type="submit">Save</Button>
        </div>
      </form>
    </Modal>
  )
}
