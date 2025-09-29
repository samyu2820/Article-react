import React from 'react'

export default function BlogPost({post, onBack}){
  if(!post) return null
  return (
    <div className="prose max-w-none bg-white p-8 rounded shadow">
      <button className="mb-4 text-sm underline" onClick={onBack}>← Back</button>
      <h2>{post.title}</h2>
      <p className="text-sm text-slate-500">{post.date}</p>
      <div className="mt-4 whitespace-pre-wrap">{post.content}</div>
    </div>
  )
}