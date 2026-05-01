import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { prisma } from "@/lib/prisma"
import { Shield, User, Mail, UserPlus } from 'lucide-react'

export default async function TeamPage() {
  const session = await getServerSession(authOptions)
  const users = await prisma.user.findMany({
    orderBy: { name: 'asc' }
  })

  const isAdmin = (session?.user as any)?.role === 'ADMIN'

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '2rem' }}>Team Members</h1>
          <p style={{ color: 'var(--muted)' }}>Manage your organization's members and roles.</p>
        </div>
        {isAdmin && (
          <button className="btn-primary">
            <UserPlus size={20} />
            Invite Member
          </button>
        )}
      </header>

      <div className="glass" style={{ overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--card-border)', color: 'var(--muted)', fontSize: '0.85rem' }}>
                <th style={{ padding: '1rem 2rem' }}>MEMBER</th>
                <th style={{ padding: '1rem 2rem' }}>EMAIL</th>
                <th style={{ padding: '1rem 2rem' }}>ROLE</th>
                <th style={{ padding: '1rem 2rem' }}>STATUS</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user.id} style={{ borderBottom: '1px solid var(--card-border)' }}>
                  <td style={{ padding: '1.25rem 2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <div style={{ 
                        width: '40px', 
                        height: '40px', 
                        borderRadius: '50%', 
                        background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: '700',
                        fontSize: '1rem'
                      }}>
                        {user.name?.charAt(0) || <User size={20} />}
                      </div>
                      <div style={{ fontWeight: '600' }}>{user.name}</div>
                    </div>
                  </td>
                  <td style={{ padding: '1.25rem 2rem', color: 'var(--muted)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Mail size={14} />
                      {user.email}
                    </div>
                  </td>
                  <td style={{ padding: '1.25rem 2rem' }}>
                    <div style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '0.5rem',
                      color: user.role === 'ADMIN' ? 'var(--secondary)' : 'var(--muted)'
                    }}>
                      <Shield size={16} />
                      <span style={{ fontSize: '0.9rem', fontWeight: '600' }}>{user.role}</span>
                    </div>
                  </td>
                  <td style={{ padding: '1.25rem 2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--success)', fontSize: '0.85rem' }}>
                      <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'currentColor' }} />
                      Active
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
