import React from 'react'

export default function Header({ onNew }){
  return (
    <header className="py-6 bg-white shadow-sm">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <h1 className="text-2xl font-semibold">My React Blog</h1>
        <nav className="space-x-4">
          <button onClick={onNew} className="px-3 py-1 border rounded hover:bg-slate-50">New Post</button>
        </nav>
      </div>
    </header>
  )
}