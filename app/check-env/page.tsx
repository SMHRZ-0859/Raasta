export default function CheckEnvPage() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#f3f4f6',
      fontFamily: 'monospace'
    }}>
      <div style={{
        backgroundColor: 'white',
        padding: '2rem',
        borderRadius: '0.5rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        maxWidth: '600px',
        width: '100%'
      }}>
        <h1 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1rem' }}>
          Environment Variables Check
        </h1>
        
        <div style={{ marginBottom: '1rem' }}>
          <p><strong>SUPABASE_URL:</strong></p>
          <p style={{ 
            color: supabaseUrl ? '#10b981' : '#ef4444',
            wordBreak: 'break-all',
            backgroundColor: '#f9fafb',
            padding: '0.5rem',
            borderRadius: '0.25rem'
          }}>
            {supabaseUrl || '❌ NOT FOUND'}
          </p>
        </div>
        
        <div style={{ marginBottom: '1rem' }}>
          <p><strong>SUPABASE_ANON_KEY:</strong></p>
          <p style={{ 
            color: supabaseKey ? '#10b981' : '#ef4444',
            wordBreak: 'break-all',
            backgroundColor: '#f9fafb',
            padding: '0.5rem',
            borderRadius: '0.25rem'
          }}>
            {supabaseKey ? `✅ FOUND (${supabaseKey.substring(0, 20)}...)` : '❌ NOT FOUND'}
          </p>
        </div>
        
        <div style={{ 
          padding: '1rem',
          backgroundColor: supabaseUrl && supabaseKey ? '#d1fae5' : '#fee2e2',
          borderRadius: '0.25rem'
        }}>
          <p style={{ 
            color: supabaseUrl && supabaseKey ? '#065f46' : '#991b1b',
            fontWeight: 'bold'
          }}>
            {supabaseUrl && supabaseKey ? 
              '✅ Environment variables are configured correctly!' : 
              '❌ Environment variables are missing or incorrect!'
            }
          </p>
        </div>
        
        <div style={{ marginTop: '1rem', fontSize: '0.875rem' }}>
          <p><strong>Next steps:</strong></p>
          <ul style={{ marginLeft: '1rem', marginTop: '0.5rem' }}>
            <li>If ❌: Check your .env.local file</li>
            <li>If ✅: Try the debug page</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
