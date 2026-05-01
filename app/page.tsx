import Link from 'next/link'
import { Layout, Shield, Zap, Users } from 'lucide-react'

export default function LandingPage() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Navigation */}
      <nav style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        padding: '1.5rem 2rem',
        maxWidth: '1200px',
        margin: '0 auto',
        width: '100%'
      }}>
        <div style={{ fontSize: '1.5rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ 
            width: '32px', 
            height: '32px', 
            background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Zap size={20} color="white" />
          </div>
          Vortex
        </div>
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <Link href="/login" className="btn-outline" style={{ padding: '0.5rem 1rem' }}>Login</Link>
          <Link href="/register" className="btn-primary" style={{ padding: '0.5rem 1rem' }}>Get Started</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main style={{ 
        flex: 1, 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        justifyContent: 'center',
        textAlign: 'center',
        padding: '4rem 2rem',
        gap: '2rem'
      }}>
        <h1 className="animate-fade-in" style={{ 
          fontSize: 'clamp(2.5rem, 8vw, 4.5rem)', 
          lineHeight: 1.1,
          maxWidth: '800px',
          background: 'linear-gradient(to bottom, #fff 30%, #94a3b8)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>
          Manage Teams with <br /> Precision.
        </h1>
        <p className="animate-fade-in" style={{ 
          fontSize: '1.25rem', 
          color: 'var(--muted)',
          maxWidth: '600px',
          animationDelay: '0.1s'
        }}>
          The ultimate platform for project orchestration, task tracking, and team collaboration. Built for high-performance teams.
        </p>
        
        <div className="animate-fade-in" style={{ display: 'flex', gap: '1rem', marginTop: '1rem', animationDelay: '0.2s' }}>
          <Link href="/register" className="btn-primary" style={{ fontSize: '1.1rem', padding: '1rem 2.5rem' }}>
            Start Building
          </Link>
        </div>

        {/* Features Preview */}
        <div className="animate-fade-in" style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.5rem',
          maxWidth: '1000px',
          width: '100%',
          marginTop: '6rem',
          animationDelay: '0.3s'
        }}>
          <div className="glass glass-hover" style={{ padding: '2rem', textAlign: 'left' }}>
            <Layout style={{ color: 'var(--primary)', marginBottom: '1rem' }} />
            <h3>Project Tracking</h3>
            <p style={{ color: 'var(--muted)', marginTop: '0.5rem' }}>Visualize progress with real-time status updates and timelines.</p>
          </div>
          <div className="glass glass-hover" style={{ padding: '2rem', textAlign: 'left' }}>
            <Shield style={{ color: 'var(--secondary)', marginBottom: '1rem' }} />
            <h3>Role-Based Access</h3>
            <p style={{ color: 'var(--muted)', marginTop: '0.5rem' }}>Secure your projects with granular permissions for Admins and Members.</p>
          </div>
          <div className="glass glass-hover" style={{ padding: '2rem', textAlign: 'left' }}>
            <Users style={{ color: 'var(--accent)', marginBottom: '1rem' }} />
            <h3>Team Management</h3>
            <p style={{ color: 'var(--muted)', marginTop: '0.5rem' }}>Assign tasks, track workloads, and optimize team performance.</p>
          </div>
        </div>
      </main>

      <footer style={{ padding: '2rem', textAlign: 'center', color: 'var(--muted)', fontSize: '0.9rem' }}>
        &copy; 2026 Vortex Systems. All rights reserved.
      </footer>
    </div>
  )
}
