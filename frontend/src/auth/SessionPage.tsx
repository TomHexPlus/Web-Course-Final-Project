import { useEffect, useState } from 'react'
import { Check, LogOut } from 'lucide-react'
import { roleNames, type User } from './types'
import { auth } from './service'

export function SessionPage({ user, onLogout }: { user: User; onLogout: () => void }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(false)
  useEffect(() => {
    document.title = 'حساب کاربری | ویترینو'
    document.querySelector('h1')?.focus()
  }, [])

  async function logout() {
    setBusy(true)
    try {
      await auth.logout()
      onLogout()
    } catch {
      setError(true)
      setBusy(false)
    }
  }

  return (
    <div className="session">
      <div className="success-icon"><Check size={28} aria-hidden /></div>
      <h1 tabIndex={-1}>خوش آمدی، <bdi>{user.name}</bdi>!</h1>
      <p>با نقش <strong>{roleNames[user.role]}</strong> وارد شدی.</p>
      <p dir="ltr">{user.email}</p>
      {error && <p role="alert">خروج انجام نشد. دوباره تلاش کن.</p>}
      <button className="primary" onClick={logout} disabled={busy}>
        <LogOut size={19} aria-hidden />{busy ? 'در حال خروج…' : 'خروج از حساب'}
      </button>
    </div>
  )
}
