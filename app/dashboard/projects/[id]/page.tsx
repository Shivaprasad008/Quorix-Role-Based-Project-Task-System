import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { prisma } from "@/lib/prisma"
import { Plus, Clock, CheckCircle2, AlertCircle, Calendar, User } from 'lucide-react'
import Link from 'next/link'
import { redirect } from "next/navigation"

export default async function ProjectDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const session = await getServerSession(authOptions)
  const userId = (session?.user as any)?.id

  const project = await prisma.project.findUnique({
    where: { id },
    include: {
      owner: true,
      tasks: {
        include: {
          assignee: true
        },
        orderBy: { createdAt: 'desc' }
      }
    }
  })

  if (!project) redirect('/dashboard/projects')

  const stats = {
    todo: project.tasks.filter(t => t.status === 'TODO').length,
    inProgress: project.tasks.filter(t => t.status === 'IN_PROGRESS').length,
    done: project.tasks.filter(t => t.status === 'DONE').length,
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--muted)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
            <Link href="/dashboard/projects">Projects</Link>
            <span>/</span>
            <span>{project.name}</span>
          </div>
          <h1 style={{ fontSize: '2.5rem' }}>{project.name}</h1>
          <p style={{ color: 'var(--muted)', maxWidth: '600px' }}>{project.description}</p>
        </div>
        <Link href={`/dashboard/projects/${id}/tasks/new`} className="btn-primary">
          <Plus size={20} />
          Add Task
        </Link>
      </header>

      {/* Mini Stats */}
      <div style={{ display: 'flex', gap: '1.5rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
        <div className="glass" style={{ padding: '1rem 2rem', display: 'flex', alignItems: 'center', gap: '1rem', minWidth: '180px' }}>
          <div style={{ color: 'var(--muted)' }}><Clock size={20} /></div>
          <div>
            <div style={{ fontSize: '1.25rem', fontWeight: '700' }}>{stats.todo}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--muted)', fontWeight: '600' }}>TO DO</div>
          </div>
        </div>
        <div className="glass" style={{ padding: '1rem 2rem', display: 'flex', alignItems: 'center', gap: '1rem', minWidth: '180px' }}>
          <div style={{ color: 'var(--warning)' }}><Clock size={20} /></div>
          <div>
            <div style={{ fontSize: '1.25rem', fontWeight: '700' }}>{stats.inProgress}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--muted)', fontWeight: '600' }}>IN PROGRESS</div>
          </div>
        </div>
        <div className="glass" style={{ padding: '1rem 2rem', display: 'flex', alignItems: 'center', gap: '1rem', minWidth: '180px' }}>
          <div style={{ color: 'var(--success)' }}><CheckCircle2 size={20} /></div>
          <div>
            <div style={{ fontSize: '1.25rem', fontWeight: '700' }}>{stats.done}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--muted)', fontWeight: '600' }}>COMPLETED</div>
          </div>
        </div>
      </div>

      {/* Tasks Table */}
      <div className="glass" style={{ overflow: 'hidden' }}>
        <div style={{ padding: '1.5rem 2rem', borderBottom: '1px solid var(--card-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ fontSize: '1.25rem' }}>Tasks</h2>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--card-border)', color: 'var(--muted)', fontSize: '0.85rem' }}>
                <th style={{ padding: '1rem 2rem' }}>TASK NAME</th>
                <th style={{ padding: '1rem 2rem' }}>ASSIGNEE</th>
                <th style={{ padding: '1rem 2rem' }}>STATUS</th>
                <th style={{ padding: '1rem 2rem' }}>PRIORITY</th>
                <th style={{ padding: '1rem 2rem' }}>DUE DATE</th>
              </tr>
            </thead>
            <tbody>
              {project.tasks.length === 0 ? (
                <tr>
                  <td colSpan={5} style={{ padding: '3rem', textAlign: 'center', color: 'var(--muted)' }}>
                    No tasks created for this project yet.
                  </td>
                </tr>
              ) : (
                project.tasks.map(task => (
                  <tr key={task.id} style={{ borderBottom: '1px solid var(--card-border)' }}>
                    <td style={{ padding: '1.25rem 2rem' }}>
                      <div style={{ fontWeight: '600' }}>{task.title}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--muted)', marginTop: '0.25rem' }}>{task.description?.substring(0, 50)}...</div>
                    </td>
                    <td style={{ padding: '1.25rem 2rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: 'var(--card-border)', display: 'flex', alignItems: 'center', justifyItems: 'center', fontSize: '0.7rem' }}>
                          <User size={12} style={{ margin: 'auto' }} />
                        </div>
                        <span style={{ fontSize: '0.9rem' }}>{task.assignee?.name || 'Unassigned'}</span>
                      </div>
                    </td>
                    <td style={{ padding: '1.25rem 2rem' }}>
                      <div style={{ 
                        padding: '0.25rem 0.75rem', 
                        borderRadius: '100px', 
                        fontSize: '0.7rem', 
                        fontWeight: '700',
                        display: 'inline-block',
                        background: 
                          task.status === 'DONE' ? 'rgba(16, 185, 129, 0.1)' : 
                          task.status === 'IN_PROGRESS' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(255, 255, 255, 0.1)',
                        color: 
                          task.status === 'DONE' ? 'var(--success)' : 
                          task.status === 'IN_PROGRESS' ? 'var(--warning)' : 'white'
                      }}>
                        {task.status.replace('_', ' ')}
                      </div>
                    </td>
                    <td style={{ padding: '1.25rem 2rem' }}>
                      <div style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '0.4rem', 
                        fontSize: '0.85rem',
                        color: 
                          task.priority === 'HIGH' ? 'var(--danger)' : 
                          task.priority === 'MEDIUM' ? 'var(--warning)' : 'var(--success)'
                      }}>
                        <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'currentColor' }} />
                        {task.priority}
                      </div>
                    </td>
                    <td style={{ padding: '1.25rem 2rem', fontSize: '0.9rem', color: 'var(--muted)' }}>
                      {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No date'}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
