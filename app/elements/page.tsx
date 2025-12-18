'use client'

import ElementEditor from '@/components/ElementEditor'
import Link from 'next/link'

export default function ElementsPage() {
  return (
    <main style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column',
      alignItems: 'center',
      padding: '2rem'
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%',
        maxWidth: '1600px',
        marginBottom: '2rem'
      }}>
        <h1 style={{ 
          fontSize: '2rem',
          fontWeight: 'bold',
          color: '#1a1a1a',
          margin: 0
        }}>
          Menu Elements Editor
        </h1>
        <Link
          href="/"
          style={{
            padding: '0.75rem 1.5rem',
            backgroundColor: '#2196f3',
            color: '#fff',
            textDecoration: 'none',
            borderRadius: '4px',
            fontSize: '1rem',
            fontWeight: '500'
          }}
        >
          ← Back to Face Maker
        </Link>
      </div>
      <ElementEditor />
    </main>
  )
}

