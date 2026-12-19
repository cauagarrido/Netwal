import React,{useState,useEffect,useRef} from 'react'
import {ArrowLeft,ArrowRight,Layers,Workflow,ChartColumn,CodeXml,CircleCheck,MessageCircle} from 'lucide-react'
import {questions,diagnose} from './diagnosis'

import {services} from './content'

const icons=[Layers,CodeXml,Workflow,ChartColumn]
const areas=services.map(([name,description],i)=>[icons[i],name,description])

function Solutions(){
  return <>
    <small>Netwal · Soluções</small>
    <h1>Conheça nossas soluções</h1>
    <div className="areas">{areas.map(([Icon,name,description])=>
      <article key={name}><Icon size={34}/><h2>{name}</h2><p>{description}</p></article>
    )}</div>
    <div className="prompt"><strong>Não sabe qual dessas soluções faz sentido para sua empresa?</strong>
      <a className="btn" href="#diagnostico">Faça seu diagnóstico <ArrowRight/></a>
    </div>
  </>
}

function Result({answers,restart}){
  const {category,title,summary,ideas,next,extra,message}=diagnose(answers)
  const phone=import.meta.env.VITE_WHATSAPP?.replace(/\D/g,'')
  return <div className="result">
    <div className="center"><CircleCheck size={44}/><small>Seu diagnóstico está pronto</small>
      <h1>{title}</h1><p>{category}</p>
    </div>
    <h2>O que identificamos</h2><p>{summary}</p>
    <h2>Soluções que podem ajudar</h2><ul>{ideas.map(item=><li key={item}>{item}</li>)}</ul>
    {!!extra.length&&<p><strong>Também vale avaliar</strong> · {extra.join(' e ')}</p>}
    <div className="next"><h2>Próximo passo</h2><p>{next}</p></div>
    <details><summary>Conferir respostas e mensagem</summary><p>{message}</p></details>
    {phone?<a className="btn" target="_blank" rel="noopener noreferrer" href={'https://wa.me/'+phone+'?text='+encodeURIComponent(message)}><MessageCircle/>Quero conversar com a Netwal</a>:
      <>
        <button className="btn pending" disabled><MessageCircle/>Quero conversar com a Netwal <span>Em breve</span></button>
        <a className="restart download" download="Diagnostico-Netwal.txt" href={'data:text/plain;charset=utf-8,'+encodeURIComponent(message)}>Baixar meu diagnóstico</a>
      </>}
    <button className="restart" onClick={restart}>Refazer diagnóstico</button>
  </div>
}

const empty=()=>questions.map(()=>[])
function Quiz(){
  const [step,setStep]=useState(0)
  const [answers,setAnswers]=useState(empty)
  const panel=useRef(null)
  useEffect(()=>{
    window.scrollTo({top:0,behavior:'instant'})
    panel.current.focus({preventScroll:true})
  },[step])
  const [question,options]=questions[step]||[]
  const multi=step===2
  const last=step===questions.length-1
  function choose(index){
    const none=options.length-1
    const selected=answers[step]
    let updated=[index]
    if(multi){
      if(selected.includes(index)) updated=selected.filter(i=>i!==index)
      else if(index!==none) updated=[...selected.filter(i=>i!==none),index]
    }
    setAnswers(answers.map((value,i)=>i===step?updated:value))
  }
  return <div className="quiz" key={step} ref={panel} tabIndex={-1}>
    {question?<form onSubmit={e=>{e.preventDefault();setStep(step+1)}}>
      <small>Diagnóstico · Pergunta {step+1} de {questions.length}</small>
      <progress value={step+1} max={questions.length} aria-label="Progresso"/>
      <h1 id="question">{question}</h1>
      <p>{multi?'Marque todas as opções que se aplicam.':last?'Opcional. Escolha uma resposta ou avance para o resultado.':'Escolha uma opção.'}</p>
      <div role="group" aria-labelledby="question">{options.map(([label],i)=>
        <label key={label}><input type={multi?'checkbox':'radio'} name="answer" checked={answers[step].includes(i)} onChange={()=>choose(i)}/>{label}</label>
      )}</div>
      <div className="controls">
        <button type="button" disabled={!step} onClick={()=>setStep(step-1)}>Voltar</button>
        <button className="btn" disabled={!last&&!answers[step].length}>{last?'Ver diagnóstico':'Continuar'} <ArrowRight size={18}/></button>
      </div>
    </form>:<Result answers={answers} restart={()=>{setAnswers(empty());setStep(0)}}/>}
  </div>
}

export default function Journey({page}){
  return <main className="journey">
    <div className="wrap bar"><a href="#home"><img className="logo" src="/netwal.svg" alt="Netwal"/></a>
      <a href="#home"><ArrowLeft size={18}/> Início</a></div>
    <div className="journey-body">{page==='#solucoes'?<Solutions/>:<Quiz/>}</div>
  </main>
}
