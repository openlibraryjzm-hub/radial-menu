'use client'

import FaceMaker from '@/components/FaceMaker'
import Link from 'next/link'

export default function Home() {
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
        maxWidth: '1200px',
        marginBottom: '2rem'
      }}>
        <h1 style={{ 
          fontSize: '2rem',
          fontWeight: 'bold',
          color: '#1a1a1a',
          margin: 0
        }}>
          Face Maker - Projective Homography
        </h1>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <Link
            href="/editor"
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
            Letter Editor →
          </Link>
          <Link
            href="/elements"
            style={{
              padding: '0.75rem 1.5rem',
              backgroundColor: '#4caf50',
              color: '#fff',
              textDecoration: 'none',
              borderRadius: '4px',
              fontSize: '1rem',
              fontWeight: '500'
            }}
          >
            Elements Editor →
          </Link>
        </div>
      </div>
      <FaceMaker />
    </main>
  )
}

