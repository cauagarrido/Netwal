import React, {useState, useEffect} from 'react'
import {ArrowRight, Menu, X} from 'lucide-react'
import {navigation, anchor, benefits} from './content'

export function Header(){
  const [open,setOpen]=useState(false)
  const [active,setActive]=useState('home')
  useEffect(()=>{
    const update=()=>setActive(navigation.map(anchor).filter(id=>document.getElementById(id).getBoundingClientRect().top<=window.innerHeight*.35).pop()||'home')
    const escape=e=>{if(e.key==='Escape') setOpen(false)}
    window.addEventListener('scroll',update)
    window.addEventListener('keydown',escape)
    update()
    return ()=>{window.removeEventListener('scroll',update);window.removeEventListener('keydown',escape)}
  },[])
  return <header><div className="wrap bar" onClick={e=>{if(e.target.closest('a')) setOpen(false)}}>
    <a href="#home"><img className="logo" src="/netwal.svg" alt="Netwal · Integrações e soluções digitais"/></a>
    <button className="menu" aria-expanded={open} aria-controls="nav" aria-label="Menu" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
    <nav id="nav" className={open?'open':''}>{navigation.map(name=><a key={name} aria-current={active===anchor(name)?'location':undefined} href={'#'+anchor(name)}>{name}</a>)}</nav>
  </div></header>
}

export function Hero({choose}){
  return <section id="home">
    <svg className="wave" viewBox="0 0 900 680" preserveAspectRatio="none" aria-hidden="true">
      <defs><linearGradient id="sea" x2=".35" y2="1"><stop stopColor="#00a6b8"/><stop offset=".5" stopColor="#6ee7e3"/><stop offset="1" stopColor="#edfeff"/></linearGradient></defs>
      <path fill="url(#sea)" opacity=".52" d="M0 570C120 140 450 365 560 150Q650 -30 900 -20V680H0Z"/>
      <path fill="url(#sea)" d="M0 600C240 350 495 512 690 126Q750 0 900 -30V680H0Z"/>
      <path fill="url(#sea)" d="M0 610C400 470 570 540 780 150Q850 26 900 0V680H0Z"/>
      <path fill="#fff" opacity=".4" d="M0 620Q760 600 900 212V680H0Z"/>
    </svg>
    <div className="wrap">
      <div className="intro">
        <div className="copy">
          <h1>Soluções digitais<br/>para impulsionar<br/>o seu negócio</h1>
          <p>Tecnologia, estratégia e criatividade para conectar sua marca, otimizar processos, atrair clientes e gerar resultados reais.</p>
          <div className="actions"><a className="btn" href="#contato">Solicite uma proposta <ArrowRight size={21}/></a><a className="btn outline" href="#solucoes">Conheça nossas soluções</a></div>
        </div>
        <div className="art"><img src="/notebook.webp" alt="Notebook com gráfico de crescimento" fetchPriority="high"/></div>
      </div>
      <div id="solucoes" className="grid">
        {benefits.map(([Icon,a,b,i])=><a key={a} href="#servicos" onClick={()=>choose(i)}><Icon strokeWidth={1.85}/><strong>{a}<br/><span>{b}</span></strong></a>)}
      </div>
    </div>
  </section>
}

