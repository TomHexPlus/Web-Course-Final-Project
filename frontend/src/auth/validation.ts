import type { FieldName } from './types'

export type Screen = 'login' | 'register' | 'recover' | 'reset'
export type Values = Record<FieldName, string>
export const empty: Values = { name: '', email: '', password: '', repeat: '', code: '' }

export const fields: Record<Screen, FieldName[]> = {
  login: ['email', 'password'],
  register: ['name', 'email', 'password'],
  recover: ['email'],
  reset: ['code', 'password', 'repeat'],
}

export function digits(value: string) {
  return value.replace(/[۰-۹٠-٩]/g, digit => String(digit.charCodeAt(0) % 16))
}

export function validate(field: FieldName, values: Values, screen: Screen) {
  const value = values[field].trim()
  switch (field) {
    case 'name':
      if (value.length < 2) return 'نام خود را با دست‌کم ۲ حرف وارد کنید.'
      if (!/\p{L}/u.test(value)) return 'نام باید شامل حروف باشد.'
      break
    case 'email':
      if (!value) return 'ایمیل را وارد کنید.'
      if (!/^[^\s@.]+(?:\.[^\s@.]+)*@(?:[a-z\d](?:[a-z\d-]*[a-z\d])?\.)+[a-z]{2,}$/i.test(value)) {
        return 'ایمیل معتبری مانند name@example.com وارد کنید.'
      }
      break
    case 'password':
      if (!value) return 'گذرواژه را وارد کنید.'
      if (screen !== 'login' && values.password.length < 8) return 'گذرواژه باید حداقل ۸ نویسه داشته باشد.'
      break
    case 'repeat':
      if (values.repeat !== values.password) return 'تکرار گذرواژه با گذرواژهٔ جدید یکسان نیست.'
      break
    case 'code':
      if (!/^\d{6}$/.test(digits(value))) return 'کد بازیابی ۶ رقمی را وارد کنید.'
  }
}
