export default function SimplePage() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#f3f4f6',
      fontFamily: 'system-ui, sans-serif'
    }}>
      <div style={{
        backgroundColor: 'white',
        padding: '2rem',
        borderRadius: '0.5rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        maxWidth: '400px',
        width: '100%'
      }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>
          Simple Test Page
        </h1>
        <p style={{ color: '#6b7280', marginBottom: '1rem' }}>
          If you can see this page, Next.js is working!
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <a href="/debug" style={{ color: '#2563eb', textDecoration: 'underline' }}>
            → Debug Supabase Connection
          </a>
          <a href="/dev-login" style={{ color: '#2563eb', textDecoration: 'underline' }}>
            → Admin Login
          </a>
          <a href="/quick-user" style={{ color: '#2563eb', textDecoration: 'underline' }}>
            → User Login
          </a>
        </div>
      </div>
    </div>
  )
}
