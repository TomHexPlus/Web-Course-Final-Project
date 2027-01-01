export const roleNames = {
  customer: 'مشتری',
  seller: 'فروشنده',
  admin: 'مدیر',
} as const

export type Role = keyof typeof roleNames
export type User = { id: string; name: string; email: string; role: Role }
export type Credentials = { email: string; password: string }
export type Registration = Credentials & { name: string }
export type FieldName = 'name' | 'email' | 'password' | 'repeat' | 'code'
export type Errors = Partial<Record<FieldName | 'form', string>>

export class AuthError extends Error {
  constructor(message: string, readonly field: FieldName | 'form' = 'form') {
    super(message)
  }
}

// The Django adapter should implement this contract without demoLogin or demoCode.
export interface AuthService {
  current(): Promise<User | null>
  login(input: Credentials): Promise<User>
  register(input: Registration): Promise<User>
  logout(): Promise<void>
  requestReset(email: string): Promise<{ demoCode?: string }>
  confirmReset(email: string, code: string, password: string): Promise<void>
  demoLogin?(role: Role): Promise<User>
}
