import { Rocket, Layers, ChartNoAxesColumnIncreasing } from 'lucide-react'

export const navigation = ['Home','Soluções','Serviços','Aplicações','Sobre','Contato']
export const anchor = name => name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()

export const benefits = [
  [Rocket,'Tecnologia','e integração',2],
  [Layers,'Soluções','personalizadas',1],
  [ChartNoAxesColumnIncreasing,'Resultados','reais',3],
]
export const services = [
  ['Evolução de sistemas existentes','Aprimoramos os sistemas que sua empresa já utiliza, adicionando funcionalidades, integrações e automações para tornar os processos mais eficientes.'],
  ['Desenvolvimento sob medida','Desenvolvemos sistemas, plataformas e aplicativos personalizados para atender às necessidades específicas da sua empresa, quando as soluções disponíveis no mercado não são suficientes.'],
  ['Integração e automação','Conectamos sistemas e automatizamos tarefas e processos, utilizando tecnologias e inteligência artificial para reduzir atividades manuais e otimizar a operação.'],
  ['Gestão e inteligência','Organizamos dados e informações em indicadores, relatórios e ferramentas de gestão que facilitam o acompanhamento da empresa e apoiam decisões mais estratégicas.']
]
export const projects = [
  ['Clínica','Agendamento e atendimento integrados','O paciente agenda seu horário online, recebe confirmação e lembretes automáticos. A equipe acompanha os agendamentos em um só lugar.',1],
  ['Comércio','Pedidos e estoque conectados','Uma venda realizada online atualiza o estoque e gera automaticamente uma tarefa para a equipe responsável pela separação do pedido.',2],
  ['Operações','Gestão de entregas e indicadores','A empresa centraliza os pedidos, acompanha o andamento das entregas e identifica atrasos por região em um painel de gestão.',3],
]
export const guides = [
  ['Quando escolher uma landing page?','Use uma página única para divulgar uma oferta com uma ação principal, como pedir um orçamento. Se cada serviço exige explicações e exemplos próprios, um site com várias páginas facilita a consulta.'],
  ['Qual processo automatizar primeiro?','Comece por uma tarefa frequente, repetitiva e com regras claras. Anote o tempo gasto hoje e os erros mais comuns para comparar depois da mudança.'],
  ['O que incluir no pedido de proposta?','Descreva quem vai usar a solução, como a tarefa funciona hoje e qual dificuldade você quer resolver. Inclua ferramentas em uso e prazos importantes.'],
]
