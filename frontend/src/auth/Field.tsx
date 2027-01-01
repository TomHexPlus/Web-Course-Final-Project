import { useState } from 'react'
import { Eye, EyeOff, KeyRound, LockKeyhole, Mail, UserRound } from 'lucide-react'
import type { FieldName } from './types'
import type { Screen } from './validation'

const settings = {
  name: { icon: UserRound, label: 'نام و نام خانوادگی', placeholder: 'مثلاً سارا مرادی', auto: 'name' },
  email: { icon: Mail, label: 'ایمیل', placeholder: 'name@example.com', auto: 'username' },
  code: { icon: KeyRound, label: 'کد بازیابی', placeholder: 'کد ۶ رقمی', auto: 'one-time-code' },
  password: { icon: LockKeyhole, label: 'گذرواژه', placeholder: 'گذرواژهٔ خود را وارد کنید', auto: 'current-password' },
  repeat: { icon: LockKeyhole, label: 'تکرار گذرواژه', placeholder: 'گذرواژهٔ جدید را تکرار کنید', auto: 'new-password' },
}

type Props = {
  name: FieldName
  screen: Screen
  value: string
  error?: string
  onChange: (value: string) => void
  onBlur: () => void
}

export function Field({ name, screen, value, error, onChange, onBlur }: Props) {
  const [visible, setVisible] = useState(false)
  const { icon: Icon, label, placeholder, auto } = settings[name]
  const secret = name === 'password' || name === 'repeat'
  const creating = name === 'password' && screen !== 'login'
  const title = name === 'password' && screen === 'reset' ? 'گذرواژهٔ جدید' : label
  const type = secret && !visible ? 'password' : name === 'email' ? 'email' : 'text'
  return (
    <div className="field">
      <label htmlFor={name}>{title}</label>
      <div className={'control' + (error ? ' invalid' : '')}>
        <Icon aria-hidden size={20} />
        <input id={name} name={name} type={type} value={value} required
          maxLength={name === 'name' ? 100 : name === 'email' ? 254 : 128}
          inputMode={name === 'code' ? 'numeric' : undefined}
          dir={name === 'name' ? 'auto' : 'ltr'}
          autoCapitalize="off" spellCheck={false}
          autoComplete={creating ? 'new-password' : auto}
          placeholder={creating ? 'حداقل ۸ نویسه' : placeholder}
          aria-invalid={!!error} aria-describedby={error ? name + '-error' : undefined}
          onChange={event => onChange(event.target.value)} onBlur={onBlur}
        />
        {secret && (
          <button className="eye" type="button" aria-label={(visible ? 'پنهان کردن ' : 'نمایش ') + title}
            onClick={() => setVisible(!visible)}>
            {visible ? <EyeOff size={20} aria-hidden /> : <Eye size={20} aria-hidden />}
          </button>
        )}
      </div>
      {error && <p id={name + '-error'} role="alert">{error}</p>}
    </div>
  )
}
