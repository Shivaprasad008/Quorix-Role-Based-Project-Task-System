'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'react-hot-toast'
import { FolderPlus, ChevronLeft } from 'lucide-react'
import Link from 'next/link'
import axios from 'axios'

export default function NewProjectPage() {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      await axios.post('/api/projects', { name, description })
      toast.success('Project created successfully')
      router.push('/dashboard/projects')
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Failed to create project')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div style={{ maxWidth: '600px' }}>
      <Link href="/dashboard/projects" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--muted)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
        <ChevronLeft size={16} />
        Back to Projects
      </Link>

      <header style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem' }}>New Project</h1>
        <p style={{ color: 'var(--muted)' }}>Define the scope and goals for your next big thing.</p>
      </header>

      <div className="glass" style={{ padding: '2rem' }}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.9rem', color: 'var(--muted)' }}>Project Name</label>
            <input 
              type="text" 
              className="input" 
              placeholder="e.g. Q3 Marketing Campaign" 
              required 
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.9rem', color: 'var(--muted)' }}>Description (Optional)</label>
            <textarea 
              className="input" 
              style={{ minHeight: '120px', resize: 'vertical' }}
              placeholder="What is this project about?" 
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            <button 
              type="submit" 
              className="btn-primary" 
              style={{ flex: 1 }}
              disabled={isLoading}
            >
              {isLoading ? 'Creating...' : 'Create Project'}
            </button>
            <Link href="/dashboard/projects" className="btn-outline" style={{ flex: 1, textAlign: 'center' }}>
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}
