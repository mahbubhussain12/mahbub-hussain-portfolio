
import { useState, useEffect } from 'react'
import { supabase } from './supabase'

function App() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [mode, setMode] = useState('login')

  useEffect(() => {
    const { data: listener } = supabase.auth.onAuthStateChange(
      (event) => {
        if (event === 'PASSWORD_RECOVERY') {
          setMode('update')
          setMessage('নতুন পাসওয়ার্ড সেট করুন')
        }
      }
    )

    return () => listener.subscription.unsubscribe()
  }, [])

  async function handleLogin(e) {
    e.preventDefault()
    setMessage('লগইন হচ্ছে...')

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    setMessage(error ? 'লগইন ব্যর্থ: ' + error.message : 'Admin Login সফল হয়েছে!')
  }

  async function handleForgot(e) {
    e.preventDefault()
    setMessage('')

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: window.location.origin,
    })

    setMessage(error ? error.message : 'আপনার ইমেইলে Password Reset লিংক পাঠানো হয়েছে।')
  }

  async function handleUpdate(e) {
    e.preventDefault()

    const { error } = await supabase.auth.updateUser({ password })

    if (error) {
      setMessage('Password পরিবর্তন হয়নি: ' + error.message)
    } else {
      setMessage('নতুন Password সফলভাবে সেট হয়েছে!')
      setPassword('')
      setMode('login')
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: '#080808', color: '#d4af37', display: 'flex', justifyContent: 'center', alignItems: 'center', fontFamily: 'Arial' }}>
      <form
        onSubmit={mode === 'login' ? handleLogin : mode === 'forgot' ? handleForgot : handleUpdate}
        style={{ width: '320px', padding: '30px', border: '1px solid #d4af37', borderRadius: '12px' }}
      >
        <h2 style={{ textAlign: 'center' }}>MAHBUB HUSSAIN</h2>

        <p style={{ textAlign: 'center' }}>
          {mode === 'login' ? 'ADMIN LOGIN' : mode === 'forgot' ? 'FORGOT PASSWORD' : 'UPDATE PASSWORD'}
        </p>

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ width: '100%', padding: '12px', marginBottom: '12px', boxSizing: 'border-box' }}
        />

        {mode !== 'forgot' && (
          <input
            type="password"
            placeholder={mode === 'update' ? 'New Password' : 'Password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
            style={{ width: '100%', padding: '12px', marginBottom: '15px', boxSizing: 'border-box' }}
          />
        )}

        <button
          type="submit"
          style={{ width: '100%', padding: '12px', background: '#d4af37', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}
        >
          {mode === 'login' ? 'LOGIN' : mode === 'forgot' ? 'SEND RESET LINK' : 'UPDATE PASSWORD'}
        </button>

        {mode === 'login' && (
          <p
            onClick={() => { setMode('forgot'); setMessage('') }}
            style={{ textAlign: 'center', cursor: 'pointer' }}
          >
            Forgot Password?
          </p>
        )}

        {mode !== 'login' && (
          <p
            onClick={() => { setMode('login'); setMessage('') }}
            style={{ textAlign: 'center', cursor: 'pointer' }}
          >
            Back to Login
          </p>
        )}

        <p>{message}</p>
      </form>
    </div>
  )
}

export default App
