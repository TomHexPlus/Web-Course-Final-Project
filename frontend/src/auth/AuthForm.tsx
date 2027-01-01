import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowLeft, ArrowRight, LoaderCircle, ShieldCheck, Store, UserRound } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Field } from './Field'
import { auth } from './service'
import { AuthError, roleNames, type Errors, type FieldName, type Role, type User } from './types'
import { digits, empty, fields, validate, type Screen } from './validation'

const titles = {
  login: 'ورود به حساب کاربری',
  register: 'ساخت حساب کاربری',
  recover: 'بازیابی گذرواژه',
  reset: 'تعیین گذرواژهٔ جدید',
}
const actions = {
  login: 'ورود به حساب',
  register: 'ثبت‌نام',
  recover: 'دریافت کد بازیابی',
  reset: 'ذخیرهٔ گذرواژهٔ جدید',
}
const roles = [
  { role: 'customer', icon: UserRound },
  { role: 'seller', icon: Store },
  { role: 'admin', icon: ShieldCheck },
] as const

type Props = { mode: Exclude<Screen, 'reset'>; onLogin: (user: User) => void }

export function AuthForm({ mode, onLogin }: Props) {
  const location = useLocation()
  const navigate = useNavigate()
  const heading = useRef<HTMLHeadingElement>(null)
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState<Errors>({})
  const [pending, setPending] = useState(false)
  const [reset, setReset] = useState<{ demoCode?: string }>()
  const screen = reset ? 'reset' : mode
  const login = screen === 'login'
  const register = screen === 'register'

  useEffect(() => {
    document.title = titles[screen] + ' | ویترینو'
    heading.current?.focus({ preventScroll: true })
  }, [screen])

  function change(name: FieldName, value: string) {
    const next = { ...values, [name]: value }
    setValues(next)
    const updated = { ...errors, form: undefined }
    if (errors[name]) updated[name] = validate(name, next, screen)
    if (screen === 'login' && name === 'email' && next.password) updated.password = undefined
    if (name === 'password' && next.repeat) updated.repeat = validate('repeat', next, screen)
    setErrors(updated)
  }

  async function run(operation: () => Promise<void>) {
    if (pending) return
    setPending(true)
    setErrors({})
    try {
      await operation()
    } catch (error) {
      const issue = error instanceof AuthError ? error : new AuthError(
        'عملیات انجام نشد. دسترسی به حافظهٔ مرورگر و اتصال را بررسی کنید.',
      )
      setErrors({ [issue.field]: issue.message })
      requestAnimationFrame(() => document.getElementById(issue.field)?.focus())
    } finally {
      setPending(false)
    }
  }

  function submit(event: FormEvent) {
    event.preventDefault()
    const invalid: Errors = {}
    for (const name of fields[screen]) {
      const message = validate(name, values, screen)
      if (message) invalid[name] = message
    }
    const first = Object.keys(invalid)[0]
    if (first) {
      setErrors(invalid)
      document.getElementById(first)?.focus()
      return
    }
    const email = values.email.trim()
    const { password, name, code } = values
    void run(async () => {
      switch (screen) {
        case 'login':
          onLogin(await auth.login({ email, password }))
          break
        case 'register':
          onLogin(await auth.register({ name: name.trim(), email, password }))
          break
        case 'recover':
          setReset(await auth.requestReset(email))
          break
        case 'reset':
          await auth.confirmReset(email, digits(code.trim()), password)
          navigate('/login', { replace: true, state: { changed: true } })
      }
    })
  }

  function demo(role: Role) {
    const enter = auth.demoLogin
    if (enter) void run(async () => onLogin(await enter(role)))
  }

  return (
    <>
      <h1 ref={heading} tabIndex={-1}>{titles[screen]}</h1>
      <p className="intro">
        {login && <>حساب کاربری ندارید؟ <Link to="/register">ثبت‌نام کنید</Link></>}
        {register && <>قبلاً ثبت‌نام کرده‌اید؟ <Link to="/login">وارد شوید</Link></>}
        {screen === 'recover' && 'ایمیل حساب خود را برای دریافت کد بازیابی وارد کنید.'}
        {reset && <>کد بازیابی برای <bdi>{values.email}</bdi> را وارد کنید.</>}
      </p>
      {login && location.state?.changed && <p className="notice" role="status">گذرواژه تغییر کرد. با گذرواژهٔ جدید وارد شوید.</p>}
      {reset?.demoCode && (
        <p className="notice" role="status">
          کد آزمایشی <strong dir="ltr">{reset.demoCode}</strong> تا ۵ دقیقه معتبر است. ایمیلی ارسال نمی‌شود.
        </p>
      )}
      <form onSubmit={submit} noValidate aria-busy={pending}>
        <fieldset disabled={pending}>
          {fields[screen].map(name => (
            <Field key={name} name={name} screen={screen} value={values[name]} error={errors[name]}
              onChange={value => change(name, value)}
              onBlur={() => {
                if (values[name] && !errors[name]) setErrors(old => ({ ...old, [name]: validate(name, values, screen) }))
              }}
            />
          ))}
          {login && <Link className="forgot" to="/forgot-password">گذرواژه را فراموش کرده‌اید؟</Link>}
          {reset && (
            <button className="text-button" type="button" onClick={() => {
              setValues({ ...empty, email: values.email })
              setErrors({})
              setReset(undefined)
            }}>تغییر ایمیل یا دریافت کد جدید</button>
          )}
          {errors.form && <p role="alert" id="form" tabIndex={-1}>{errors.form}</p>}
          <button className="primary" type="submit">
            {pending ? <><LoaderCircle className="spin" size={20} aria-hidden />در حال پردازش…</>
              : <>{actions[screen]}<ArrowLeft size={21} aria-hidden /></>}
          </button>
        </fieldset>
      </form>
      {login && auth.demoLogin && (
        <section className="demos" aria-label="ورود آزمایشی">
          <p>ورود آزمایشی با نقش</p>
          <div className="role-list">
            {roles.map(({ role, icon: Icon }) => (
              <button key={role} type="button" disabled={pending} onClick={() => demo(role)}>
                <Icon size={19} aria-hidden />{roleNames[role]}
              </button>
            ))}
          </div>
        </section>
      )}
      {register && <p className="hint">نسخهٔ آزمایشی است. از گذرواژهٔ واقعی استفاده نکنید.</p>}
      {mode === 'recover' && <Link className="back" to="/login"><ArrowRight size={18} aria-hidden />بازگشت به ورود</Link>}
    </>
  )
}
