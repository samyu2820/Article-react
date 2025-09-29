import React, {useState} from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import BlogList from './components/BlogList'
import BlogPost from './components/BlogPost'
import NewPostForm from './components/NewPostForm'
import { initialPosts } from './data/posts'

export default function App(){
  const [posts, setPosts] = useState(initialPosts)
  const [selected, setSelected] = useState(null)
  const [creating, setCreating] = useState(false)

  function openPost(post){ setSelected(post); setCreating(false) }
  function backToList(){ setSelected(null); setCreating(false) }
  function startNew(){ setCreating(true); setSelected(null) }
  function savePost(p){
    const next = { ...p, id: (posts.length ? Math.max(...posts.map(x=>x.id)) + 1 : 1) }
    setPosts([next, ...posts])
    setSelected(next)
    setCreating(false)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header onNew={startNew} />
      <main className="container mx-auto px-4 py-10 flex-1">
        {!selected && !creating && (
          <>
            <h2 className="text-2xl mb-6">Latest posts</h2>
            <BlogList posts={posts} onOpen={openPost} />
          </>
        )}

        {selected && (
          <BlogPost post={selected} onBack={backToList} />
        )}

        {creating && (
          <NewPostForm onSave={savePost} onCancel={backToList} />
        )}
      </main>
      <Footer />
    </div>
  )
}