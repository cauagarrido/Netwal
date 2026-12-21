import React,{useState,useEffect} from 'react'
import {createRoot} from 'react-dom/client'
import {ArrowUpRight, Plus, Instagram, MessageCircle, Mail, Stethoscope, ShoppingCart, Truck} from 'lucide-react'
import '@fontsource-variable/plus-jakarta-sans'
import './styles.css'
import './mobile.css'
import './journey.css'
import Journey from './Journey'
import {Header, Hero} from './Hero'
import {services,projects} from './content'

function Accordion({items,current,toggle,onSelect}){
  return <div>{items.map(([name,text],i)=><div className="row" key={name}>
    <button aria-expanded={current===i} onClick={()=>toggle(current===i?-1:i)}>{name}<Plus/></button>
    {current===i&&<div className="answer"><p>{text}</p>{onSelect&&<a href="#contato" onClick={()=>onSelect(i)}>Solicitar proposta <ArrowUpRight size={18}/></a>}</div>}
  </div>)}</div>
}

function Contact({selected}){
  const phone = '5571999103031'
  const profile = import.meta.env.VITE_INSTAGRAM?.trim().replace(/^@/,'')
  const message = 'Olá, Netwal! Gostaria de uma proposta para '+(services[selected]?.[0]||'um projeto digital')+'.'
  const channels = [
    {name:'netwalintegracao@gmail.com',Icon:Mail,url:'mailto:netwalintegracao@gmail.com'},
    {name:'WhatsApp · (71) 99910-3031', Icon:MessageCircle, url:phone && 'https://wa.me/'+phone+'?text='+encodeURIComponent(message)},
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
    <section id="aplicacoes"><div className="wrap"><small>Aplicações</small><h2>Tecnologia aplicada às necessidades de cada negócio.</h2>
      <div className="grid applications">{projects.map(([sector,title,desc],i)=>{const Icon=[Stethoscope,ShoppingCart,Truck][i];return <article key={title}><img src={'/aplicacao-'+i+'.webp'} srcSet={`/aplicacao-${i}-360.webp 360w, /aplicacao-${i}-720.webp 720w, /aplicacao-${i}-1200.webp 1200w`} sizes="(max-width: 760px) calc(88vw - 48px), (max-width: 1240px) calc((88vw - 180px) / 3), 328px" width={720} height={497} decoding="async" loading="lazy" alt={['Exemplo ilustrativo de agenda de clínica','Exemplo ilustrativo de loja online','Exemplo ilustrativo de gestão de entregas'][i]}/><small><Icon size={23}/>{sector}</small><h3>{title}</h3><p>{desc}</p><a href="#solucoes">Conheça as soluções <ArrowUpRight size={18}/></a></article>})}</div>
    </div></section>
    <section id="sobre"><div className="wrap split">
      <div><small>Sobre a Netwal</small><h2>Tecnologia que faz sentido para o seu negócio.</h2></div>
      <div><p>Cada empresa tem necessidades e desafios próprios. Por isso, nosso trabalho começa entendendo a realidade do seu negócio.</p><p>A partir disso, conectamos tecnologia, ferramentas e especialistas para desenvolver soluções que atendam às suas necessidades e tornem sua operação mais eficiente.</p></div>
    </div></section>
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



