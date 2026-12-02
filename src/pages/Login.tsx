import { useState } from 'react'
import { OrbitalField } from '../components/OrbitalField'
import type { FormEvent } from 'react'
import { ArrowRight, Mail, LockKeyhole, Eye, EyeOff, Plus } from 'lucide-react'
import { Logo, Wave } from '../components/Visual'

type LoginProps = { onLogin: (remember: boolean) => void }
export default function Login({ onLogin }: LoginProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [remember, setRemember] = useState(false)
  const [message, setMessage] = useState('')
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (email.trim().toLowerCase() === 'admin@agencia.com' && password === '123456') onLogin(remember)
    else setMessage('E-mail ou senha incorretos.')
  }
  return <main className='login-page'>
    <header className='login-header'><Logo/><span className='technical-label'>ACESSO RESTRITO — 001</span></header>
    <div className='login-layout'>
      <section className='login-visual'>
        <span className='technical-label'>/// DIGITAL MARKETING AGENCY</span><OrbitalField passive/>
        <h1>Estratégia.<br/>Criatividade.<br/><span>Futuro.</span></h1>
        <p>Transformamos ideias em experiências. Dados em estratégias. Estratégias em resultados.</p>
        <span className='technical-label visual-code'>SYSTEM / ORBE / V.04</span>
      </section>
      <section className='login-content'><div className='login-card'>
        <Plus className='corner corner-top' size={18}/><Plus className='corner corner-bottom' size={18}/>
        <span className='technical-label'>/// PORTAL DE ACESSO</span>
        <h2>Bem-vindo de volta.</h2><p className='muted'>Entre na plataforma para acessar sua agência.</p>
        <form onSubmit={handleSubmit}>
          <label htmlFor='email'>E-mail</label><div className='input-group'><Mail size={18}/><input id='email' type='email' placeholder='Seu endereço de e-mail' value={email} onChange={e=>setEmail(e.target.value)} autoComplete='username' required/></div>
          <label htmlFor='password'>Senha</label><div className='input-group'><LockKeyhole size={18}/><input id='password' type={showPassword?'text':'password'} placeholder='Sua senha' value={password} onChange={e=>setPassword(e.target.value)} autoComplete='current-password' required/><button type='button' className='icon-button' aria-label={showPassword?'Ocultar senha':'Mostrar senha'} onClick={()=>setShowPassword(!showPassword)}>{showPassword?<EyeOff size={18}/>:<Eye size={18}/>}</button></div>
          <div className='form-options'><label className='remember'><input type='checkbox' checked={remember} onChange={e=>setRemember(e.target.checked)}/>Lembrar-me</label><button type='button' className='text-button' onClick={()=>setMessage('Acesso de demonstração: admin@agencia.com / 123456')}>Esqueci minha senha</button></div>
          {message && <p className='form-message' role='status'>{message}</p>}
          <button className='button button-primary login-button'>Entrar na plataforma<ArrowRight size={20}/></button>
        </form>
        <div className='login-divider'><span>ORBE — ACCESS SYSTEM</span></div><div className='login-status'><span className='status-dot'/>Ambiente demonstrativo</div>
      </div></section>
    </div>
    <footer className='login-footer'><span>© 2026 ORBE®</span><span>STRATEGY / CREATIVE / PERFORMANCE</span><span>V.04</span></footer>
    <div className='login-wave'><Wave/></div>
  </main>
}
