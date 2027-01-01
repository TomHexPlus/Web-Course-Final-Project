import { AuthError, type AuthService, type Role, type User } from './types'

// Phase 1 only. Browser data is editable and cannot enforce permissions.
type Account = { user: User; salt: string; verifier: string }
const usersKey = 'vitrino.v1.accounts'
const sessionKey = 'vitrino.v1.session'
const demos: Record<Role, User> = {
  customer: { id: 'demo-customer', name: 'سارا مرادی', email: 'customer@example.test', role: 'customer' },
  seller: { id: 'demo-seller', name: 'علی شریفی', email: 'seller@example.test', role: 'seller' },
  admin: { id: 'demo-admin', name: 'نسترن کیانی', email: 'admin@example.test', role: 'admin' },
}

const normalize = (email: string) => email.trim().toLowerCase()
let challenge: { email: string; code: string; expires: number } | undefined

function accounts(): Account[] {
  const data = JSON.parse(localStorage.getItem(usersKey) ?? '[]')
  if (!Array.isArray(data)) throw new AuthError('خواندن حساب‌های آزمایشی ممکن نیست.')
  return data
}

function start(user: User) {
  sessionStorage.setItem(sessionKey, user.id)
  challenge = undefined
  return user
}

async function derive(password: string, salt: string) {
  if (!crypto.subtle) throw new AuthError('برنامه را روی localhost یا HTTPS باز کنید.')
  const encoder = new TextEncoder()
  const key = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits'])
  const hash = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt: encoder.encode(salt), iterations: 600000 }, key, 256,
  )
  return btoa(String.fromCharCode(...new Uint8Array(hash)))
}

async function newPassword(password: string) {
  if (!crypto.subtle) throw new AuthError('برنامه را روی localhost یا HTTPS باز کنید.')
  const salt = crypto.randomUUID()
  return { salt, verifier: await derive(password, salt) }
}

export const mockAuth: AuthService = {
  async current() {
    const id = sessionStorage.getItem(sessionKey)
    if (!id) return null
    return Object.values(demos).find(user => user.id === id)
      ?? accounts().find(a => a.user.id === id)?.user ?? null
  },

  async login({ email, password }) {
    const account = accounts().find(a => a.user.email === normalize(email))
    if (!account || await derive(password, account.salt) !== account.verifier) {
      throw new AuthError('ایمیل یا گذرواژه درست نیست.', 'password')
    }
    return start(account.user)
  },

  async demoLogin(role) {
    return start(demos[role])
  },

  async register({ email, password, name }) {
    const address = normalize(email)
    const secret = await newPassword(password)
    const rows = accounts()
    if (rows.some(a => a.user.email === address) || Object.values(demos).some(u => u.email === address)) {
      throw new AuthError('این ایمیل قبلاً ثبت شده است. وارد حساب خود شوید.', 'email')
    }
    const user: User = { id: crypto.randomUUID(), name: name.trim(), email: address, role: 'customer' }
    localStorage.setItem(usersKey, JSON.stringify([...rows, { user, ...secret }]))
    return start(user)
  },

  async logout() {
    sessionStorage.removeItem(sessionKey)
  },

  async requestReset(email) {
    const address = normalize(email)
    if (!accounts().some(a => a.user.email === address)) {
      throw new AuthError('حسابی با این ایمیل در این مرورگر ثبت نشده است.', 'email')
    }
    const code = String(100000 + crypto.getRandomValues(new Uint32Array(1))[0] % 900000)
    challenge = { email: address, code, expires: Date.now() + 5 * 60 * 1000 }
    return { demoCode: code }
  },

  async confirmReset(email, code, password) {
    const address = normalize(email)
    if (!challenge || challenge.email !== address || challenge.expires <= Date.now()) {
      throw new AuthError('کد منقضی شده است. کد جدید بگیرید.', 'code')
    }
    if (code !== challenge.code) throw new AuthError('کد بازیابی درست نیست.', 'code')
    const previous = challenge
    const secret = await newPassword(password)
    if (previous !== challenge) throw new AuthError('آخرین کد را وارد کنید.', 'code')
    const rows = accounts()
    const account = rows.find(a => a.user.email === address)
    if (!account) throw new AuthError('حساب پیدا نشد. درخواست بازیابی را تکرار کنید.')
    Object.assign(account, secret)
    localStorage.setItem(usersKey, JSON.stringify(rows))
    challenge = undefined
    sessionStorage.removeItem(sessionKey)
  },
}
