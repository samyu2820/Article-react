import React, {useState} from 'react'

export default function NewPostForm({onSave, onCancel}){
  const [title, setTitle] = useState('')
  const [excerpt, setExcerpt] = useState('')
  const [content, setContent] = useState('')

  function submit(e){
    e.preventDefault()
    onSave({ title, excerpt, content, date: new Date().toISOString().slice(0,10) })
  }

  return (
    <form onSubmit={submit} className="space-y-4 bg-white p-6 rounded shadow">
      <div>
        <label className="block text-sm">Title</label>
        <input value={title} onChange={e=>setTitle(e.target.value)} className="w-full border rounded p-2" />
      </div>
      <div>
        <label className="block text-sm">Excerpt</label>
        <input value={excerpt} onChange={e=>setExcerpt(e.target.value)} className="w-full border rounded p-2" />
      </div>
      <div>
        <label className="block text-sm">Content</label>
        <textarea value={content} onChange={e=>setContent(e.target.value)} className="w-full border rounded p-2 h-40" />
      </div>
      <div className="flex gap-2">
        <button type="submit" className="px-4 py-2 border rounded">Save</button>
        <button type="button" onClick={onCancel} className="px-4 py-2">Cancel</button>
      </div>
    </form>
  )
}