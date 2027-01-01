import { useEffect, useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { AuthForm } from './auth/AuthForm'
import { SessionPage } from './auth/SessionPage'
import { auth } from './auth/service'
import type { User } from './auth/types'
import { Artwork } from './Artwork'

export function App() {
  const [user, setUser] = useState<User | null>()
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let active = true
    auth.current().then(
      result => { if (active) setUser(result) },
      () => { if (active) setFailed(true) },
    )
    return () => { active = false }
  }, [])

  return (
    <main className="auth-layout">
      <section className="panel">
        <div className="content">
          <div className="brand"><img src="/logo.svg" alt="" width="44" height="44" />ویترینو</div>
          {failed ? (
            <div role="alert">
              <p>خواندن حساب ممکن نشد. دسترسی به حافظهٔ مرورگر را بررسی کنید.</p>
              <button className="primary" onClick={() => window.location.reload()}>تلاش دوباره</button>
            </div>
          ) : user === undefined ? (
            <p role="status">در حال بررسی حساب…</p>
          ) : user ? (
            <Routes>
              <Route path="/session" element={<SessionPage user={user} onLogout={() => setUser(null)} />} />
              <Route path="*" element={<Navigate replace to="/session" />} />
            </Routes>
          ) : (
            <Routes>
              <Route path="/login" element={<AuthForm key="login" mode="login" onLogin={setUser} />} />
              <Route path="/register" element={<AuthForm key="register" mode="register" onLogin={setUser} />} />
              <Route path="/forgot-password" element={<AuthForm key="recover" mode="recover" onLogin={setUser} />} />
              <Route path="*" element={<Navigate replace to="/login" />} />
            </Routes>
          )}
        </div>
      </section>
      <Artwork />
    </main>
  )
}
