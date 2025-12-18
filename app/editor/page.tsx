'use client'

import LetterEditor from '@/components/LetterEditor'

export default function EditorPage() {
  return (
    <main style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column',
      alignItems: 'center',
      padding: '2rem'
    }}>
      <h1 style={{ 
        marginBottom: '2rem',
        fontSize: '2rem',
        fontWeight: 'bold',
        color: '#1a1a1a'
      }}>
        Letter Editor
      </h1>
      <LetterEditor />
    </main>
  )
}

