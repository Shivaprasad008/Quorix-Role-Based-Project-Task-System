'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'react-hot-toast'
import { ChevronLeft } from 'lucide-react'
import Link from 'next/link'
import axios from 'axios'
import React from 'react'

export default function NewTaskPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = React.use(params)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState('MEDIUM')
  const [assigneeId, setAssigneeId] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [users, setUsers] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get('/api/users')
        setUsers(res.data)
      } catch (error) {
        toast.error('Failed to fetch team members')
      }
    }
    fetchUsers()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      await axios.post('/api/tasks', { 
        title, 
        description, 
        priority, 
        assigneeId, 
        dueDate: dueDate ? new Date(dueDate).toISOString() : null,
        projectId: id 
      })
      toast.success('Task created successfully')
      router.push(`/dashboard/projects/${id}`)
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Failed to create task')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div style={{ maxWidth: '600px' }}>
      <Link href={`/dashboard/projects/${id}`} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--muted)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
        <ChevronLeft size={16} />
        Back to Project
      </Link>

      <header style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem' }}>New Task</h1>
        <p style={{ color: 'var(--muted)' }}>Break down the project into actionable items.</p>
      </header>

      <div className="glass" style={{ padding: '2rem' }}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.9rem', color: 'var(--muted)' }}>Task Title</label>
            <input 
              type="text" 
              className="input" 
              placeholder="e.g. Design System Documentation" 
              required 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.9rem', color: 'var(--muted)' }}>Description (Optional)</label>
            <textarea 
              className="input" 
              style={{ minHeight: '100px', resize: 'vertical' }}
              placeholder="What needs to be done?" 
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.9rem', color: 'var(--muted)' }}>Priority</label>
              <select 
                className="input" 
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
              >
                <option value="LOW">Low</option>
                <option value="MEDIUM">Medium</option>
                <option value="HIGH">High</option>
              </select>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.9rem', color: 'var(--muted)' }}>Due Date</label>
              <input 
                type="date" 
                className="input" 
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.9rem', color: 'var(--muted)' }}>Assign To</label>
            <select 
              className="input" 
              value={assigneeId}
              onChange={(e) => setAssigneeId(e.target.value)}
              required
            >
              <option value="">Select a team member</option>
              {users.map(user => (
                <option key={user.id} value={user.id}>{user.name} ({user.role})</option>
              ))}
            </select>
          </div>
          
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            <button 
              type="submit" 
              className="btn-primary" 
              style={{ flex: 1 }}
              disabled={isLoading}
            >
              {isLoading ? 'Creating...' : 'Create Task'}
            </button>
            <Link href={`/dashboard/projects/${id}`} className="btn-outline" style={{ flex: 1, textAlign: 'center' }}>
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}
