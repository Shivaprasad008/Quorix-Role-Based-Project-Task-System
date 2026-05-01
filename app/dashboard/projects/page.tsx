import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { prisma } from "@/lib/prisma"
import { FolderPlus, MoreVertical, Calendar, Users } from 'lucide-react'
import Link from 'next/link'
import { redirect } from "next/navigation"

export default async function ProjectsPage() {
  const session = await getServerSession(authOptions)
  const userId = (session?.user as any)?.id

  const projects = await prisma.project.findMany({
    where: {
      OR: [
        { ownerId: userId },
        { tasks: { some: { assigneeId: userId } } }
      ]
    },
    include: {
      owner: true,
      _count: {
        select: { tasks: true }
      }
    },
    orderBy: { createdAt: 'desc' }
  })

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '2rem' }}>Projects</h1>
          <p style={{ color: 'var(--muted)' }}>Manage your team's initiatives</p>
        </div>
        <Link href="/dashboard/projects/new" className="btn-primary">
          <FolderPlus size={20} />
          Create Project
        </Link>
      </header>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', 
        gap: '1.5rem' 
      }}>
        {projects.length === 0 ? (
          <div className="glass" style={{ gridColumn: '1 / -1', padding: '4rem', textAlign: 'center' }}>
            <FolderPlus size={48} style={{ color: 'var(--muted)', marginBottom: '1rem' }} />
            <h3>No projects found</h3>
            <p style={{ color: 'var(--muted)', marginTop: '0.5rem' }}>Start by creating your first project.</p>
          </div>
        ) : (
          projects.map(project => (
            <Link key={project.id} href={`/dashboard/projects/${project.id}`} className="glass glass-hover" style={{ padding: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                <div style={{ 
                  width: '40px', 
                  height: '40px', 
                  background: 'rgba(99, 102, 241, 0.1)',
                  borderRadius: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--primary)'
                }}>
                  <FolderPlus size={20} />
                </div>
                <button><MoreVertical size={20} style={{ color: 'var(--muted)' }} /></button>
              </div>

              <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>{project.name}</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--muted)', marginBottom: '1.5rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                {project.description || 'No description provided.'}
              </p>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '1rem', borderTop: '1px solid var(--card-border)' }}>
                <div style={{ display: 'flex', gap: '1rem', color: 'var(--muted)', fontSize: '0.8rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <Calendar size={14} />
                    {new Date(project.createdAt).toLocaleDateString()}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <Users size={14} />
                    {project._count.tasks} Tasks
                  </div>
                </div>
                <div style={{ fontSize: '0.8rem', fontWeight: '600', color: 'var(--primary)' }}>
                  Owner: {project.owner.name?.split(' ')[0]}
                </div>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  )
}
