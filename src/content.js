import { Rocket, Layers, ChartNoAxesColumnIncreasing } from 'lucide-react'

export const navigation = ['Home','Serviços','Projetos','Sobre','Conteúdo','Contato','Soluções']
export const anchor = name => name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()

export const benefits = [
  [Rocket,'Tecnologia','e integração',2],
  [Layers,'Soluções','personalizadas',1],
  [ChartNoAxesColumnIncreasing,'Resultados','reais',3],
]
export const services = [
  ['Evolução de sistemas existentes','Melhorias em sistemas que a empresa já utiliza, com novas funcionalidades, integrações, automações e relatórios.'],
  ['Desenvolvimento sob medida','Criação de sistemas, plataformas e aplicativos para necessidades que as ferramentas prontas não atendem.'],
  ['Integração e automação','Conexão entre sistemas, automatização de tarefas e aplicação de inteligência artificial em processos.'],
  ['Gestão e inteligência','Organização de informações, indicadores, análises e ferramentas para apoiar decisões.']
]
export const projects = [
  ['Clínica','Agenda digital','O paciente consulta as especialidades, escolhe um horário livre e recebe a confirmação.',1],
  ['Comércio','Pedidos integrados','Uma venda na loja virtual atualiza o estoque e cria uma tarefa de separação.',2],
  ['Operações','Painel de entregas','A equipe identifica atrasos por região e acompanha as entregas do dia.',3],
]
export const guides = [
  ['Quando escolher uma landing page?','Use uma página única para divulgar uma oferta com uma ação principal, como pedir um orçamento. Se cada serviço exige explicações e exemplos próprios, um site com várias páginas facilita a consulta.'],
  ['Qual processo automatizar primeiro?','Comece por uma tarefa frequente, repetitiva e com regras claras. Anote o tempo gasto hoje e os erros mais comuns para comparar depois da mudança.'],
  ['O que incluir no pedido de proposta?','Descreva quem vai usar a solução, como a tarefa funciona hoje e qual dificuldade você quer resolver. Inclua ferramentas em uso e prazos importantes.'],
]
