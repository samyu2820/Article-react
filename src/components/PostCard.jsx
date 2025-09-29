import React from 'react'
export default function PostCard({post, onOpen}){
  return (
    <article className="border rounded p-4 bg-white hover:shadow cursor-pointer" onClick={() => onOpen(post)}>
      <h3 className="text-xl font-semibold">{post.title}</h3>
      <p className="text-sm text-slate-500">{post.date}</p>
      <p className="mt-2 text-slate-700">{post.excerpt}</p>
    </article>
  )
}