import React from 'react'
import PostCard from './PostCard'

export default function BlogList({posts, onOpen}){
  return (
    <div className="grid md:grid-cols-2 gap-6">
      {posts.map(p => <PostCard key={p.id} post={p} onOpen={onOpen} />)}
    </div>
  )
}