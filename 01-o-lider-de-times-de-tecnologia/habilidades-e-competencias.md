# Habilidades e competências da liderança

Parte do manual [O Líder de Times de Tecnologia](./README.md).

Habilidade é o que você consegue fazer sob pressão, com repetição. Competência é a habilidade aplicada ao padrão que o papel exige, de forma estável o bastante para outras pessoas contarem com ela. Saber explicar feedback não é competência. A competência aparece quando o feedback acontece a tempo, com exemplo, e a pessoa sabe o que muda.

## Por que isso importa

O papel de tech manager é julgado por procuração: qualidade da contratação, clareza das prioridades, retenção de quem performa, poucos sustos em produção, stakeholders que entendem o trade-off. Tudo isso depende de um conjunto pequeno de habilidades praticadas toda semana. Esperar “experiência” no lugar de prática deixa o líder repetindo o primeiro ano várias vezes.

## Um modelo enxuto

Cinco competências cobrem o papel. Profundidade varia com o nível; a presença das cinco não varia.

### 1. Literacia técnica

Você não precisa ser a melhor pessoa do time em código. Precisa o suficiente para:

- perceber quando uma estimativa esconde risco estrutural;
- perguntar sobre operabilidade, segurança, custo e teste, não só sobre prazo;
- proteger tempo de dívida técnica com argumento, não com fé;
- não ser refém de uma única voz técnica.

A literacia se mantém com leitura de design docs, participação seletiva em incidentes e uma área em que você ainda acompanha a implementação de perto. Some por completo e o julgamento fica decorativo.

### 2. Gestão de pessoas

Inclui contratação, integração, 1:1, feedback, plano de desenvolvimento, promoção e desligamento.

**1:1.** Ritmo quinzenal é um bom padrão; semanal no início ou em crise. A pauta padrão é da pessoa, não o status do projeto. Status tem outro fórum. Uma estrutura que funciona:

- Como você está, de verdade?
- O que está difícil e o que está fluindo?
- Que feedback você tem para mim?
- O que você quer estar apto a fazer daqui a seis meses, e o que desta quinzena ajuda?

**Feedback.** Use situação, comportamento e impacto. “Na review de terça, você interrompeu a Ana três vezes. O efeito foi que a proposta dela não foi avaliada.” Combine o cuidado com o desafio. Feedback guardado para a avaliação anual chega tarde e parece armadilha.

**Delegação.** Uma escada simples, combinada em voz alta:

1. Eu faço, você observa.
2. Você faz, eu reviso antes de sair.
3. Você faz, eu reviso depois.
4. Você decide e me informa.
5. Você decide e segue.

Subir degrau é desenvolvimento. Pular do 1 ao 5 sem combinar é abandono.

### 3. Clareza e decisão

Competência rara e muito visível. Significa:

- escrever o problema em uma frase que o time reconhece;
- separar decisão reversível de irreversível;
- nomear quem decide;
- registrar o que foi decidido, o que ficou de fora e quando revisar.

Uma decisão sem dono volta como reunião. Uma decisão sem memória volta como retrabalho.

### 4. Entrega como sistema

Olhar fluxo, não heroísmo. Perguntas de competência:

- Onde o trabalho espera?
- Qual é a definição de pronto, incluindo observabilidade e suporte?
- Qual fatia de capacidade está em incidente, dívida e interrupção?
- O plano da sprint sobrevive ao primeiro pedido urgente? Se não, o plano está mentindo.

Competência aqui é conversar com dados do próprio fluxo (lead time, taxa de falha, envelhecimento de pull request, frequência de plantão) sem transformar o time em fábrica de métricas.

### 5. Interface com a organização

Traduzir nos dois sentidos. Para o time: restrição real, política, prioridade da empresa. Para fora: custo de uma promessa, risco, alternativa, o que precisaria ser verdade para dizer sim.

Inclui escrever para quem não é do time. Um bom memorando de uma página evita uma cadeia de reuniões. Inclui também dizer não com alternativa: “não cabe neste ciclo; cabe se adiarmos X ou se reduzirmos o escopo a Y”.

## Competências por nível

| Nível | Ênfase |
| --- | --- |
| Tech lead / supervisor de squad | Qualidade técnica, feedback entre pares, planejamento de curto prazo, facilitação |
| Engineering manager | Pessoas, sistema de entrega de um time, stakeholders diretos, contratação |
| Gerente de gerentes | Estratégia técnica, calendário de liderança, sucessão, orçamento, coerência entre times |
| Direção | Portfólio, estrutura organizacional, risco da empresa, narrativa para o board |

Promover alguém porque era excelente no nível anterior, sem treinar a ênfase nova, é a falha de sucessão mais comum.

## Como desenvolver

Competência não cresce em curso isolado. Cresce em trabalho real com observação:

1. Escolha uma competência por trimestre.
2. Defina um comportamento observável. Exemplo: “todo feedback corretivo sai em até cinco dias, com situação e impacto”.
3. Peça a uma pessoa de confiança para dizer se está acontecendo.
4. Revise na retrospectiva pessoal da sexta. O que você evitou?

Para o time, o mesmo método. Plano de desenvolvimento com doze objetivos não é plano. Um objetivo ligado ao trabalho do trimestre é plano.

## Sinais de lacuna

- Você é o gargalo de revisão ou de aprovação pequena.
- Surpresas de performance na avaliação anual.
- Stakeholders descobrem atraso por outro canal.
- O time não sabe recusar demanda, então você vive apagando incêndio que a falta de critério produziu.
- Discussão técnica vira argumentação de autoridade (“porque eu já vi”).

## Armadilhas

- Listar soft skills como oposto de técnica. Interface, feedback e decisão são habilidades duras do papel.
- Terceirizar pessoas para o RH e técnica para o tech lead, ficando sem ofício.
- Confundir presença em reunião com interface. Interface boa reduz reunião.
- Medir competência de liderança só por felicidade do time ou só por velocidade. Os dois números isolados enganam.

## Checklist

- [ ] Tenho 1:1 recorrente, com pauta que não é status.
- [ ] Feedback corretivo recente teve exemplo específico e chegou perto do fato.
- [ ] Cada pessoa-chave está num degrau de delegação explícito.
- [ ] Decisões importantes têm dono, data e memória escrita.
- [ ] Sei onde o trabalho espera e qual capacidade está comprometida com não planejado.
- [ ] Há uma competência só minha em desenvolvimento neste trimestre, com comportamento observável.

## Para ir além

- Camille Fournier — *The Manager's Path*.
- Julie Zhuo — *The Making of a Manager*.
- Will Larson — *An Elegant Puzzle* e *Staff Engineer*.
- Kim Scott — *Radical Candor*, para feedback.
