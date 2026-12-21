// Each option contributes points to one or more recommendations.
export const questions = [
  ['Qual é o principal desafio da sua empresa hoje?', [
    ['Tenho dificuldade para atender e acompanhar meus clientes.', {support:6}],
    ['Preciso atrair mais clientes e aumentar minhas vendas.', {sales:5,web:1}],
    ['Tenho muitas tarefas manuais e processos repetitivos.', {flow:5}],
    ['Utilizo sistemas que não se comunicam entre si.', {flow:7}],
    ['Preciso de um sistema ou ferramenta específica para minha operação.', {dev:7}],
    ['Ainda não sei exatamente do que preciso.', {plan:5}]
  ]],
  ['Como sua empresa realiza essas atividades atualmente?', [
    ['A maior parte é feita manualmente.', {flow:2,support:1}],
    ['Utilizamos planilhas para organizar as informações.', {data:3}],
    ['Utilizamos sistemas, mas ainda precisamos fazer muitas tarefas manualmente.', {flow:3}],
    ['Temos ferramentas diferentes para cada atividade.', {flow:3}],
    ['Já temos processos automatizados.', {data:1}],
    ['Não temos um processo estruturado.', {plan:3}]
  ]],
  ['Quais dessas ferramentas sua empresa já utiliza?', [
    ['WhatsApp Business.', {support:2}], ['Site ou landing page.', {}],
    ['Instagram ou outras redes sociais.', {brand:1}], ['Anúncios no Google ou Meta.', {}],
    ['Sistema de gestão ou ERP.', {data:1}], ['CRM ou ferramenta de relacionamento com clientes.', {support:1}],
    ['Planilhas e ferramentas de escritório.', {data:2}], ['Marketplace.', {flow:1}],
    ['Nenhuma dessas ferramentas.', {plan:1}]
  ]],
  ['O que você gostaria de melhorar primeiro?', [
    ['Melhorar o atendimento ao cliente', {support:5}], ['Atrair mais clientes', {sales:5}],
    ['Automatizar tarefas', {flow:5}], ['Melhorar meus sistemas', {dev:4,flow:1}],
    ['Ter mais controle da empresa', {data:5}]
  ]],
  ['Que resultado concreto você gostaria de ver?', [
    ['Responder mais rápido e não perder contatos.', {support:6}],
    ['Gerar mais pedidos de orçamento com anúncios.', {sales:6}],
    ['Ter um site profissional que apresente a empresa.', {web:10}],
    ['Ter uma ferramenta adaptada à minha operação.', {dev:6}],
    ['Eliminar o retrabalho entre sistemas.', {flow:6}],
    ['Acompanhar os resultados em um painel.', {data:6}],
    ['Melhorar a comunicação e as imagens da marca nas redes.', {brand:11}],
    ['Definir um plano de ação para a empresa.', {plan:6}]
  ]]
]

const results = {
  support:['Automação do Atendimento','Sua empresa pode atender melhor com automação','Organizar as solicitações em uma fila ajuda a equipe a responder mais rápido e a retomar conversas pendentes.',['Triagem pelo WhatsApp Business','Integração com o CRM','Lembretes de retorno'],'Separe as três perguntas mais frequentes dos clientes e defina quais precisam de atendimento humano.'],
  sales:['Captação e Crescimento Comercial','Sua empresa tem oportunidades para crescer com tráfego pago','Para atrair novos clientes, vale acompanhar o caminho entre o anúncio, o pedido de orçamento e a venda.',['Campanhas no Google ou na Meta','Página de campanha','Acompanhamento de conversões'],'Escolha uma oferta e defina o público e o custo máximo por novo cliente antes de investir.'],
  web:['Presença Digital','Sua presença digital pode evoluir','Uma página própria pode reunir a oferta, exemplos de trabalho e um caminho claro para pedir orçamento.',['Site institucional','Landing page','Integração com o WhatsApp'],'Liste os serviços mais procurados e as dúvidas que os clientes têm antes de contratar.'],
  dev:['Desenvolvimento de Sistemas','Sua operação pode ganhar uma solução sob medida','Uma ferramenta adaptada ao fluxo da equipe pode atender tarefas que os sistemas atuais deixam de fora.',['Evolução de sistemas existentes','Plataforma personalizada','Aplicativo para a equipe'],'Descreva uma tarefa do início ao fim e identifique onde a ferramenta atual limita o trabalho.'],
  flow:['Integração e Automação','Seus processos podem trabalhar de forma integrada','Conectar as etapas de uma tarefa ajuda a evitar digitação duplicada e divergências entre ferramentas.',['Integração entre sistemas','Automação de tarefas','Classificação de documentos com IA'],'Escolha uma tarefa repetitiva e anote de onde vêm os dados e para onde precisam ir.'],
  data:['Gestão e Inteligência','Mais controle e inteligência para gerir seu negócio','Centralizar os dados torna mais fácil comparar períodos e identificar atrasos ou desvios.',['Consolidação de planilhas','Painéis de indicadores','Relatórios automáticos'],'Escolha uma decisão recorrente e os três indicadores que ajudariam a tomá-la.'],
  brand:['Comunicação e Posicionamento','Sua marca pode se comunicar melhor no digital','Uma apresentação consistente ajuda o cliente a reconhecer a empresa e entender o que ela oferece.',['Identidade visual','Modelos de publicações','Planejamento de conteúdo'],'Reúna as últimas publicações e escolha uma mensagem principal para cada público.'],
  plan:['Estruturação Digital','Sua empresa precisa de um planejamento digital estruturado','Organizar as prioridades ajuda a escolher por onde começar e quais ferramentas aproveitar.',['Mapeamento de processos','Inventário de ferramentas','Plano de implantação por etapas'],'Liste os gargalos da semana e ordene cada um pelo tempo que consome.']
}

export function diagnose(answers){
  const scores = {}
  answers.forEach((indices,i)=>indices.forEach(j=>{
    for(const [key,value] of Object.entries(questions[i][1][j][1])){
      scores[key]=(scores[key]||0)+value
    }
  }))
  if(scores.sales && !answers[2].includes(3)) scores.sales+=2
  if(scores.web && !answers[2].includes(1)) scores.web+=3
  if(scores.dev && !answers[2].includes(4)) scores.dev+=2
  const [first,...others]=Object.keys(scores).sort((a,b)=>scores[b]-scores[a])
  const [category,title,summary,ideas,next]=results[first]
  const extra=others.filter(key=>scores[key]>=3).slice(0,2).map(key=>results[key][0])
  const message=['Olá, Netwal! Quero conversar sobre meu diagnóstico.', ...questions.map(([q,options],i)=>
    q+'\n'+(answers[i].map(j=>options[j][0]).join('; ')||'Sem resposta')),
    'Diagnóstico: '+category+' — '+title, extra.length?'Também avaliar: '+extra.join(', '):'', 'Próximo passo: Conversar com a Netwal sobre como aplicar essas soluções no meu negócio.'
  ].filter(Boolean).join('\n\n')
  return {category,title,summary,ideas,next,extra,message}
}
