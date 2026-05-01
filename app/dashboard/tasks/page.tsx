import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { prisma } from "@/lib/prisma"
import { CheckCircle2, Clock, AlertCircle, Calendar, ExternalLink } from 'lucide-react'
import Link from 'next/link'

export default async function MyTasksPage() {
  const session = await getServerSession(authOptions)
  const userId = (session?.user as any)?.id

  const tasks = await prisma.task.findMany({
    where: { assigneeId: userId },
    include: {
      project: true
    },
    orderBy: { dueDate: 'asc' }
  })

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <header>
        <h1 style={{ fontSize: '2rem' }}>My Tasks</h1>
        <p style={{ color: 'var(--muted)' }}>Track your personal workload and deadlines.</p>
      </header>

      <div className="glass" style={{ padding: '2rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {tasks.length === 0 ? (
            <div style={{ padding: '4rem', textAlign: 'center', color: 'var(--muted)' }}>
              <CheckCircle2 size={48} style={{ marginBottom: '1rem', opacity: 0.5 }} />
              <h3>All caught up!</h3>
              <p>You don't have any assigned tasks at the moment.</p>
            </div>
          ) : (
            tasks.map(task => (
              <div key={task.id} className="glass-hover" style={{ 
                padding: '1.25rem', 
                borderRadius: 'var(--radius)', 
                border: '1px solid var(--card-border)',
                display: 'grid',
                gridTemplateColumns: '1fr auto',
                gap: '1rem',
                alignItems: 'center'
              }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <span style={{ 
                      width: '8px', 
                      height: '8px', 
                      borderRadius: '50%', 
                      background: 
                        task.status === 'DONE' ? 'var(--success)' : 
                        task.status === 'IN_PROGRESS' ? 'var(--warning)' : 'var(--muted)'
                    }} />
                    <h3 style={{ fontSize: '1.1rem' }}>{task.title}</h3>
                  </div>
                  <div style={{ display: 'flex', gap: '1.5rem', color: 'var(--muted)', fontSize: '0.85rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <Calendar size={14} />
                      {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No due date'}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <ExternalLink size={14} />
                      {task.project.name}
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ 
                    padding: '0.25rem 0.75rem', 
                    borderRadius: '100px', 
                    fontSize: '0.75rem', 
                    fontWeight: '700',
                    background: 
                      task.priority === 'HIGH' ? 'rgba(239, 68, 68, 0.1)' : 
                      task.priority === 'MEDIUM' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(16, 185, 129, 0.1)',
                    color: 
                      task.priority === 'HIGH' ? 'var(--danger)' : 
                      task.priority === 'MEDIUM' ? 'var(--warning)' : 'var(--success)'
                  }}>
                    {task.priority}
                  </div>
                  <Link href={`/dashboard/projects/${task.projectId}`} className="btn-outline" style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}>
                    View
                  </Link>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
