import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { prisma } from "@/lib/prisma"
import { CheckCircle2, Clock, AlertCircle, Plus } from 'lucide-react'
import Link from 'next/link'

export default async function DashboardPage() {
  const session = await getServerSession(authOptions)
  const userId = (session?.user as any)?.id

  const stats = await prisma.task.groupBy({
    by: ['status'],
    where: { assigneeId: userId },
    _count: true
  })

  const overdueCount = await prisma.task.count({
    where: {
      assigneeId: userId,
      status: { not: 'DONE' },
      dueDate: { lt: new Date() }
    }
  })

  const recentTasks = await prisma.task.findMany({
    where: { assigneeId: userId },
    take: 5,
    orderBy: { updatedAt: 'desc' },
    include: { project: true }
  })

  const getStat = (status: string) => stats.find(s => s.status === status)?._count || 0

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '2rem' }}>Dashboard</h1>
          <p style={{ color: 'var(--muted)' }}>Welcome back, {session?.user?.name}</p>
        </div>
        <Link href="/dashboard/projects" className="btn-primary">
          <Plus size={20} />
          New Project
        </Link>
      </header>

      {/* Stats Grid */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', 
        gap: '1.5rem' 
      }}>
        <div className="glass" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <span style={{ color: 'var(--muted)', fontSize: '0.9rem', fontWeight: '600' }}>TOTAL TASKS</span>
            <CheckCircle2 size={20} style={{ color: 'var(--primary)' }} />
          </div>
          <div style={{ fontSize: '2rem', fontWeight: '700' }}>
            {stats.reduce((acc, curr) => acc + curr._count, 0)}
          </div>
        </div>
        <div className="glass" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <span style={{ color: 'var(--muted)', fontSize: '0.9rem', fontWeight: '600' }}>IN PROGRESS</span>
            <Clock size={20} style={{ color: 'var(--warning)' }} />
          </div>
          <div style={{ fontSize: '2rem', fontWeight: '700' }}>{getStat('IN_PROGRESS')}</div>
        </div>
        <div className="glass" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <span style={{ color: 'var(--muted)', fontSize: '0.9rem', fontWeight: '600' }}>COMPLETED</span>
            <CheckCircle2 size={20} style={{ color: 'var(--success)' }} />
          </div>
          <div style={{ fontSize: '2rem', fontWeight: '700' }}>{getStat('DONE')}</div>
        </div>
        <div className="glass" style={{ padding: '1.5rem', borderLeft: '4px solid var(--danger)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <span style={{ color: 'var(--muted)', fontSize: '0.9rem', fontWeight: '600' }}>OVERDUE</span>
            <AlertCircle size={20} style={{ color: 'var(--danger)' }} />
          </div>
          <div style={{ fontSize: '2rem', fontWeight: '700' }}>{overdueCount}</div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="glass" style={{ padding: '2rem' }}>
        <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Recent Tasks</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {recentTasks.length === 0 ? (
            <p style={{ color: 'var(--muted)', textAlign: 'center', padding: '2rem' }}>No recent tasks found.</p>
          ) : (
            recentTasks.map(task => (
              <div key={task.id} style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                padding: '1rem',
                borderBottom: '1px solid var(--card-border)'
              }}>
                <div>
                  <div style={{ fontWeight: '600' }}>{task.title}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>{task.project.name}</div>
                </div>
                <div style={{ 
                  padding: '0.25rem 0.75rem', 
                  borderRadius: '100px', 
                  fontSize: '0.75rem', 
                  fontWeight: '700',
                  background: task.status === 'DONE' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(255, 255, 255, 0.1)',
                  color: task.status === 'DONE' ? 'var(--success)' : 'white'
                }}>
                  {task.status.replace('_', ' ')}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
