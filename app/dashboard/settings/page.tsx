import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { User, Shield, Bell, Lock } from 'lucide-react'

export default async function SettingsPage() {
  const session = await getServerSession(authOptions)

  return (
    <div style={{ maxWidth: '800px' }}>
      <header style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem' }}>Settings</h1>
        <p style={{ color: 'var(--muted)' }}>Manage your account preferences and security.</p>
      </header>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {/* Profile Section */}
        <div className="glass" style={{ padding: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem' }}>
            <div style={{ 
              width: '80px', 
              height: '80px', 
              borderRadius: '50%', 
              background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '2rem',
              fontWeight: '700'
            }}>
              {session?.user?.name?.charAt(0)}
            </div>
            <div>
              <h2 style={{ fontSize: '1.5rem' }}>{session?.user?.name}</h2>
              <p style={{ color: 'var(--muted)' }}>{session?.user?.email}</p>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.9rem', color: 'var(--muted)' }}>Display Name</label>
              <input type="text" className="input" defaultValue={session?.user?.name || ''} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.9rem', color: 'var(--muted)' }}>Email Address</label>
              <input type="email" className="input" defaultValue={session?.user?.email || ''} readOnly />
            </div>
          </div>
          <button className="btn-primary" style={{ marginTop: '1.5rem' }}>Update Profile</button>
        </div>

        {/* Other Settings Sections (Placeholders for design) */}
        <div className="glass" style={{ padding: '1.5rem 2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ color: 'var(--primary)' }}><Shield size={20} /></div>
              <div>
                <h3 style={{ fontSize: '1rem' }}>Account Security</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>Password, 2FA, and sessions.</p>
              </div>
            </div>
            <button className="btn-outline" style={{ padding: '0.5rem 1rem' }}>Manage</button>
          </div>
        </div>

        <div className="glass" style={{ padding: '1.5rem 2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ color: 'var(--warning)' }}><Bell size={20} /></div>
              <div>
                <h3 style={{ fontSize: '1rem' }}>Notifications</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>Email and browser alerts.</p>
              </div>
            </div>
            <button className="btn-outline" style={{ padding: '0.5rem 1rem' }}>Configure</button>
          </div>
        </div>

        <div className="glass" style={{ padding: '1.5rem 2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ color: 'var(--danger)' }}><Lock size={20} /></div>
              <div>
                <h3 style={{ fontSize: '1rem' }}>Privacy</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>Who can see your activity.</p>
              </div>
            </div>
            <button className="btn-outline" style={{ padding: '0.5rem 1rem' }}>Manage</button>
          </div>
        </div>
      </div>
    </div>
  )
}
