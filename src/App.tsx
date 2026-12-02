import { useEffect, useState } from 'react'
import Login from './pages/Login'
import Home from './pages/Home'
import ModulePage from './pages/ModulePage'
import ExtraPages from './pages/ExtraPages'
import { modules } from './modules'
export default function App(){
 const [authenticated,setAuthenticated]=useState(()=>sessionStorage.getItem('orbe_session')==='true'||localStorage.getItem('orbe_session')==='true')
 const [hash,setHash]=useState(window.location.hash)
 useEffect(()=>{const listener=()=>{setHash(window.location.hash);if(window.location.hash.startsWith('#/')||window.location.hash==='#inicio')window.scrollTo(0,0)};window.addEventListener('hashchange',listener);return()=>window.removeEventListener('hashchange',listener)},[])
 useEffect(()=>{const title=modules.find(m=>hash===`#/module/${m.id}`)?.title||({'#/overview':'Visão geral','#/projects':'Projetos','#/settings':'Configurações'} as Record<string,string>)[hash];document.title=`${authenticated?(title||'Home'):'Login'} — ORBE`},[hash,authenticated])
 function handleLogin(remember:boolean){sessionStorage.setItem('orbe_session','true');if(remember)localStorage.setItem('orbe_session','true');else localStorage.removeItem('orbe_session');setAuthenticated(true);window.location.hash='#inicio';window.scrollTo(0,0)}
 function handleLogout(){sessionStorage.removeItem('orbe_session');localStorage.removeItem('orbe_session');setAuthenticated(false);window.location.hash='';window.scrollTo(0,0)}
 const current=modules.find(x=>hash===`#/module/${x.id}`),extra=hash.slice(2)
 if(!authenticated)return <Login onLogin={handleLogin}/>
 if(current)return <ModulePage key={current.id} id={current.id} onLogout={handleLogout}/>
 if(extra==='overview'||extra==='projects'||extra==='settings')return <ExtraPages key={extra} page={extra} onLogout={handleLogout}/>
 return <Home onLogout={handleLogout}/>
}
