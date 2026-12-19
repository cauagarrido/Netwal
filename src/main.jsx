import React,{useState,useEffect} from 'react'
import {createRoot} from 'react-dom/client'
import {ArrowUpRight, Plus, Instagram, MessageCircle} from 'lucide-react'
import '@fontsource-variable/plus-jakarta-sans'
import './styles.css'
import './mobile.css'
import './journey.css'
import Journey from './Journey'
import {Header, Hero} from './Hero'
import {services,projects,guides} from './content'

function Accordion({items,current,toggle,onSelect}){
  return <div>{items.map(([name,text],i)=><div className="row" key={name}>
    <button aria-expanded={current===i} onClick={()=>toggle(current===i?-1:i)}>{name}<Plus/></button>
    {current===i&&<div className="answer"><p>{text}</p>{onSelect&&<a href="#contato" onClick={()=>onSelect(i)}>Solicitar proposta <ArrowUpRight size={18}/></a>}</div>}
  </div>)}</div>
}

function Contact({selected}){
  const phone = import.meta.env.VITE_WHATSAPP?.replace(/[^0-9]/g,'')
  const profile = import.meta.env.VITE_INSTAGRAM?.trim().replace(/^@/,'')
  const message = 'Olá, Netwal! Gostaria de uma proposta para '+(services[selected]?.[0]||'um projeto digital')+'.'
  const channels = [
    {name:'WhatsApp', Icon:MessageCircle, url:phone && 'https://wa.me/'+phone+'?text='+encodeURIComponent(message)},
    {name:'Instagram', Icon:Instagram, url:profile && 'https://www.instagram.com/'+encodeURIComponent(profile)+'/'},
  ]
  return <section id="contato" className="dark">
    <div className="wrap split">
      <div>
        <small>Contato</small>
        <h2>Vamos falar sobre seu projeto?</h2>
        <p>Escolha como prefere falar com a Netwal.</p>
      </div>
      <div className="channels">
        {channels.map(({name,Icon,url})=>(
          <a key={name} className="channel" href={url || undefined} target="_blank" rel="noopener noreferrer" aria-disabled={!url}>
            <Icon aria-hidden="true" size={27}/>{name}
            {url ? <ArrowUpRight aria-hidden="true"/> : <span>Em breve</span>}
          </a>
        ))}
      </div>
    </div>
  </section>
}

function Home(){
  const [current,choose]=useState(0)
  const [faq,toggle]=useState(-1)
  const [selected,select]=useState(-1)
  useEffect(()=>{
    const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
      if(isIntersecting){target.classList.add('visible');observer.unobserve(target)}
    }))
    document.querySelectorAll('main section:not(#home)>.wrap').forEach(el=>observer.observe(el))
    return ()=>observer.disconnect()
  },[])
  return <><Header/><main>
    <Hero choose={choose}/>
    <section id="servicos"><div className="wrap split">
      <div><small>Serviços</small><h2>Como podemos ajudar?</h2></div>
      <Accordion items={services} current={current} toggle={choose} onSelect={select}/>
    </div></section>
    <section id="projetos"><div className="wrap"><small>Projetos</small><h2>Exemplos de aplicação</h2>
      <div className="grid">{projects.map(([sector,title,desc,i])=><article key={title}><small>{sector}</small><h3>{title}</h3><p>{desc}</p><a href="#servicos" onClick={()=>choose(i)}>Ver serviço <ArrowUpRight size={18}/></a></article>)}</div>
    </div></section>
    <section id="sobre"><div className="wrap split">
      <div><small>Sobre a Netwal</small><h2>Tecnologia e estratégia para o seu negócio</h2></div>
      <p>A Netwal integra sistemas, desenvolve soluções sob medida e automatiza processos para tornar empresas mais eficientes. Também aprimoramos as ferramentas que sua equipe já utiliza e organizamos dados em indicadores para apoiar decisões.</p>
    </div></section>
    <section id="conteudo"><div className="wrap split"><div><small>Conteúdo</small><h2>Antes de começar</h2></div><Accordion items={guides} current={faq} toggle={toggle}/></div></section>
    <Contact selected={selected}/>
  </main><footer className="wrap bar"><img className="logo" src="/netwal.svg" alt="Netwal"/><a href="#home">Voltar ao topo ↑</a></footer></>
}
function App(){
  const [hash,setHash]=useState(window.location.hash)
  const journey=['#solucoes','#diagnostico'].includes(hash)
  useEffect(()=>{
    const update=()=>setHash(window.location.hash)
    window.addEventListener('hashchange',update)
    return ()=>window.removeEventListener('hashchange',update)
  },[])
  useEffect(()=>{
    if(journey || hash==='#home') window.scrollTo({top:0,behavior:'instant'})
    else if(hash) document.getElementById(hash.slice(1))?.scrollIntoView()
  },[hash,journey])
  return journey?<Journey page={hash}/>:<Home/>
}

createRoot(document.getElementById('root')).render(<App/>)



