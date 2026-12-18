import { Rocket, Layers, ChartNoAxesColumnIncreasing } from 'lucide-react'

export const navigation = ['Home','Soluções','Serviços','Projetos','Sobre','Conteúdo','Contato']
export const anchor = name => name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()

export const benefits = [
  [Rocket,'Tecnologia','e integração',2],
  [Layers,'Soluções','personalizadas',1],
  [ChartNoAxesColumnIncreasing,'Resultados','reais',3],
]
export const services = [
  ['Sites e landing pages','Apresente sua empresa, organize seu catálogo e facilite o primeiro contato. O projeto inclui estrutura de páginas, design responsivo e desenvolvimento.'],
  ['Sistemas sob medida','Centralize pedidos, cadastros e tarefas em um painel adaptado à rotina da equipe, com telas e permissões para cada função.'],
  ['Integrações e automação','Conecte ferramentas que sua equipe já usa. Um pedido pode atualizar o estoque e avisar o atendimento sem precisar digitar os dados de novo.'],
  ['Painéis de indicadores','Reúna dados de diferentes fontes em gráficos e relatórios. Acompanhe vendas, prazos ou conversões por período.'],
]
export const projects = [
  ['Clínica','Agenda digital','O paciente consulta as especialidades, escolhe um horário livre e recebe a confirmação.',0],
  ['Comércio','Pedidos integrados','Uma venda na loja virtual atualiza o estoque e cria uma tarefa de separação.',2],
  ['Operações','Painel de entregas','A equipe identifica atrasos por região e acompanha as entregas do dia.',3],
]
export const guides = [
  ['Quando escolher uma landing page?','Use uma página única para divulgar uma oferta com uma ação principal, como pedir um orçamento. Se cada serviço exige explicações e exemplos próprios, um site com várias páginas facilita a consulta.'],
  ['Qual processo automatizar primeiro?','Comece por uma tarefa frequente, repetitiva e com regras claras. Anote o tempo gasto hoje e os erros mais comuns para comparar depois da mudança.'],
  ['O que incluir no pedido de proposta?','Descreva quem vai usar a solução, como a tarefa funciona hoje e qual dificuldade você quer resolver. Inclua ferramentas em uso e prazos importantes.'],
]
