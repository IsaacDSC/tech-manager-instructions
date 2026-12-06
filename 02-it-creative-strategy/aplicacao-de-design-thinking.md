# Aplicação de Design Thinking

Parte do manual [IT Creative Strategy](./README.md).

Design Thinking, na formulação popularizada pela d.school de Stanford, é um ciclo de trabalho: empatizar, definir, idear, prototipar e testar. Não é uma personalidade nem uma fase nobre anterior ao “trabalho de verdade”. Aplicar é encaixar esse ciclo dentro da restrição de um time de tecnologia: agenda, legado, risco, regulação e a necessidade de terminar.

O ciclo não é uma escada que se sobe uma vez. Teste devolve você à definição. Em projeto real, você percorre pedaços dele várias vezes, com escopo cada vez menos abstrato.

## Por que isso importa

Grande parte do desperdício em TI acontece antes da primeira linha de código, quando um problema mal entendido vira projeto. O resto do desperdício acontece quando o time constrói certo a coisa errada e só descobre na homologação ou, pior, em produção. Design Thinking existe para baratear esse erro, trazendo contato com pessoas e um protótipo antes do compromisso de engenharia pesada.

Também existe um uso interno: melhorar ferramenta de desenvolvedor, fluxo de plantão, processo de mudança. O “usuário” pode ser o analista de operações. Empatia não é exclusividade de produto de prateleira.

## Os cinco movimentos

### Empatizar

Objetivo: entender a situação da pessoa no contexto dela, não confirmar o briefing.

Práticas que cabem num time ocupado:

- Entrevista curta, com história recente (“conta a última vez que você tentou…”), não com opinião (“você gostaria de um app?”).
- Observação do trabalho real: sentar junto ao suporte, ouvir uma ligação, ver o analista usar o sistema legado.
- Leitura do que a operação já sabe: motivos de chamado, abandono de funil, tempo de tarefa, erro frequente.

Cinco conversas boas corrigem mais premissa do que cinquenta respostas de formulário raso. Quantidade passa a importar quando a pergunta já está definida e você precisa estimar frequência.

O tech manager protege o acesso. Muitas descobertas morrem porque ninguém autoriza falar com cliente, com unidade ou com o time de campo. Destravar esse acesso é trabalho de gestão.

### Definir

Sintetize. Um ponto de vista útil tem pessoa, necessidade e insight:

“Analistas de conciliação precisam fechar o dia sem planilha paralela, porque os três sistemas não concordam no identificador do pagamento — e a conferência manual já passou da capacidade do turno.”

Esse enunciado não diz “construir um data lake”. Diz o que teria de mudar para o trabalho melhorar. A definição boa elimina soluções que não tocam o insight.

### Idear

Gere opções em sessão curta, com regra de divergência, e feche com critério. Inclua opções de processo, política e configuração, não só software novo. Em TI corporativa, a melhor solução às vezes é parar de pedir um dado que ninguém usa.

Meta prática: de 15 a 30 ideias brutas, agrupadas, e três finalistas que poderiam ser testadas em duas semanas. Se a sessão só produz variações da ideia original, o enquadramento estava fechado demais ou a sala tinha medo.

### Prototipar

O protótipo é uma pergunta materializada. Escolha a fidelidade pelo que você precisa aprender:

| Dúvida | Protótipo barato |
| --- | --- |
| A pessoa entende o fluxo? | Wireframe clicável ou roteiro em papel |
| O dado existe e confere? | Planilha ou consulta manual com casos reais |
| A operação aguenta a exceção? | Piloto com um time, processo ainda manual no backstage (concierge) |
| A integração é possível? | Spike técnico com descarte combinado |
| Alguém se importa o bastante para agir? | Página de oferta ou lista de espera com pedido concreto |

Marque o protótipo como descartável quando for. O maior prejuízo é um spike virar produção por inércia.

### Testar

Teste com quem vive o problema, com tarefa realista, em silêncio suficiente para observar. Peça para a pessoa pensar alto. Anote onde erra, onde hesita, onde improvisa.

Defina antes o que você quer aprender e o que faria você mudar de ideia. “Validar o conceito” é vago e empurra o time a ouvir só o elogio. “Se três de cinco analistas não localizarem o pagamento divergente em dois minutos, o fluxo não serve” é teste.

Depois do teste, decida: iterar o protótipo, voltar à definição, seguir para uma fatia em produção ou matar. Matar é um resultado legítimo do método. Sem essa opção, o ciclo é teatro anterior ao projeto que já estava vendido.

## Um encaixe de duas semanas

Para um problema contido, um squad consegue um ciclo mínimo:

| Dia | Foco |
| --- | --- |
| 1 | Enquadramento, premissas, recrutamento de quem será ouvido |
| 2–3 | Entrevistas e observação; leitura de dados de operação |
| 4 | Síntese e definição |
| 5 | Ideação e escolha de uma aposta |
| 6–8 | Protótipo |
| 9–10 | Teste e decisão escrita |

Nem todo tema cabe nisso. Arquitetura de plataforma e mudança regulatória pedem ciclos mais longos. O princípio permanece: aprendizado explícito antes de compromisso grande. Se a organização não deixa duas semanas, comece com dois dias e torne o custo da cegueira visível.

## O que o tech manager faz durante o ciclo

- Abre porta para pesquisa e segura a pressão de “já estimar o projeto completo”.
- Participa da definição o bastante para conhecer o insight, sem ditar a solução no meio da ideação.
- Garante que viabilidade (segurança, dado, legado, custo de operação) entre como critério de convergência, não como veto surpresa no fim.
- Recusa protótipo sem pergunta e teste sem critério de mudança de ideia.
- Registra a decisão onde o planejamento do trimestre olha.

## Armadilhas

- Workshop de um dia chamado de Design Thinking, sem pesquisa antes nem teste depois.
- Empatia só com o sponsor. Quem paga a iniciativa nem sempre vive o problema.
- Protótipo de alta fidelidade cedo demais, que o stakeholder entende como promessa de escopo.
- Time de design “faz DT” e engenharia recebe ata. A viabilidade chega tarde.
- Nenhuma ideia morre. Então o método não decidiu nada.
- Aplicar o ciclo completo a bug óbvio e a incidente. Lá o problema já está definido; o que falta é correção.

## Checklist

- [ ] Há pessoas reais ouvidas ou observadas, não só representantes da área.
- [ ] A definição cabe num enunciado com pessoa, necessidade e insight.
- [ ] Houve mais de um conceito, incluindo opção não digital.
- [ ] O protótipo responde a uma dúvida nomeada.
- [ ] O teste tem critério que poderia nos fazer mudar de ideia.
- [ ] A decisão final está escrita: seguir, ajustar, ou parar.

## Para ir além

- d.school, Stanford — introdução ao design thinking (os cinco movimentos).
- Tim Brown — *Change by Design*.
- Jake Knapp — *Sprint* (encaixe de cinco dias; útil como restrição de tempo, com adaptação a contextos regulados).
- Jeff Patton — *User Story Mapping* (ligar o aprendizado a fatias de entrega).
