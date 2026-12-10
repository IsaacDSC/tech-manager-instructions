# MVP, pivot e métodos ágeis

Parte do manual [Lean Startup](./README.md).

MVP, pivot e ágil resolvem problemas diferentes. O MVP existe para aprender. O pivot é uma mudança de estratégia informada por esse aprendizado. O método ágil organiza o fluxo de construção e adaptação. Juntar os três numa frase só — “somos ágeis, então tudo é MVP e a gente pivota sempre” — produz escopo incompleto, instabilidade e nenhuma evidência.

## Por que isso importa

Essas palavras já entraram no vocabulário de prazo. MVP virou “versão que lançamos sem o que daria trabalho”. Pivot virou “mudamos de ideia de novo”. Ágil virou “sem data e sem documento”. O tech manager recupera o sentido operacional de cada uma para conseguir cobrar qualidade e aprendizado ao mesmo tempo.

## MVP

Produto mínimo viável é o menor produto — ou o menor simulacro honesto de produto — que fecha o ciclo construir–medir–aprender sobre a hipótese escolhida. “Viável” significa capaz de produzir o teste, não capaz de envergonhar menos numa demo.

Não é:

- a primeira metade do roadmap, fatiada por pressa;
- protótipo visual que ninguém usa em situação real, se a hipótese é de comportamento;
- software frágil com usuário dependente e sem suporte, batizado de mínimo para fugir da definição de pronto.

Pode ser, conforme a hipótese:

| Tipo | O que é | Aprende bem | Limite |
| --- | --- | --- | --- |
| Concierge | A equipe executa o serviço manualmente, à vista | Se alguém quer o serviço | Não prova escala |
| Wizard of Oz | Parece automatizado; gente opera por trás | Valor da experiência | Esconde custo operacional se você não medir as horas |
| Fatia única | Um fluxo real, ponta a ponta, estreito | Uso num caminho de valor | Tenta a equipe a expandir antes de olhar o dado |
| Página ou oferta | Promessa específica e pedido de compromisso (espera, pré-cadastro, pagamento) | Interesse com algum custo para a pessoa | Interesse não é retenção |
| Spike | Pedaço técnico descartável | Factibilidade | Não fala de valor |

Escolha pelo que precisa aprender, não pelo que o time está com vontade de construir. Time de engenharia superestima a necessidade de spike e subestima concierge. Áreas de negócio fazem o inverso.

### MVP, protótipo, MLP

- **Protótipo** testa entendimento e usabilidade. Pode ser descartável por natureza.
- **MVP** testa uma hipótese de negócio ou de comportamento com o menor artefato honesto.
- **MLP (minimum lovable product)** é uma reação legítima ao MVP constrangedor: lembra que, em alguns mercados, a barra de qualidade faz parte da hipótese de valor. Não use a sigla para recolocar o escopo inteiro. Use para explicitar qual qualidade mínima a hipótese exige (confiança, acabamento, velocidade).

Se pessoas reais dependem do artefato amanhã, ele deixa de ser “mínimo” no sentido de descuido. Observabilidade, desligamento, privacidade e um caminho de suporte entram no mínimo.

## Pivot

Pivot é correção de rota da estratégia, apoiada em aprendizado, mantendo uma parte do que se descobriu. Não é qualquer mudança de backlog.

Eric Ries descreve vários tipos. Os mais úteis na prática:

| Tipo | O que muda |
| --- | --- |
| Zoom-in | Uma feature era o produto inteiro |
| Zoom-out | O produto era só uma parte de uma oferta maior |
| Segmento | A solução vale para outro público que não o imaginado |
| Necessidade | O público é o certo; o problema relevante é outro |
| Plataforma | Aplicação vira plataforma, ou o inverso |
| Arquitetura de negócio | De margem alta e volume baixo para volume alto e margem baixa, ou o inverso |
| Captura de valor | Muda como a organização ganha (cobrança, economia, custo evitado) |
| Motor de crescimento | Muda o que puxa a expansão: pago, viral ou recompra |
| Canal | O mesmo valor, outro caminho até a pessoa |

Um pivot deveria caber numa frase: “Acreditávamos em X, vimos Y, agora a estratégia é Z, e conservamos W.” Se não há “vimos Y”, não é pivot; é oscilação.

Pivotar tem custo: código que morre, pessoas que se confundem, sponsor que perde confiança se isso acontece toda semana. Por isso o limiar é escrito antes. Pivot frequente sem evidência destrói mais do que plano teimoso. Plano teimoso sem evidência também destrói. Os dois erros existem.

Perseverar também é decisão. Significa: a hipótese principal se sustentou o bastante para atacar a próxima, ou para escalar com um limite. Perseverar não é “seguir porque já gastamos”. Custo afundado não é evidência.

## Métodos ágeis no mesmo sistema

Ágil, no sentido do Manifesto e das práticas que sobreviveram (iteração curta, software funcionando, colaboração, resposta à mudança, qualidade técnica), é o motor de entrega. Scrum, Kanban e variantes são sistemas de fluxo.

Como encaixar:

- **Kanban** ajuda o experimento a não se perder numa sprint artificial. O fluxo é: hipótese pronta, em teste, decidida. Limite de trabalho em progresso evita cinco MVPs pela metade.
- **Scrum** ajuda quando há entrega contínua de produto já em busca mais estável, com meta de sprint que pode ser “aprender X” ou “colocar Y em produção”, desde que não se misturem sem dizer.
- **Definição de pronto** vale para os dois. Experimento em produção tem pronto operacional. Protótipo descartável tem pronto de aprendizado (foi visto pelas pessoas certas, o limiar foi medido) e data de descarte.
- **Histórias** saem da hipótese e do fluxo de valor, não de uma lista de telas do projeto original. Mapa de história (Jeff Patton) liga o MVP à jornada: a fatia atravessa a jornada inteira num cenário, em vez de construir todas as camadas de um pedaço só.

Ágil responde “como construímos e adaptamos esta semana?”. Lean Startup responde “por que isto, e o que faremos com o resultado?”. Uma planning que só estima história, sem uma hipótese viva quando o contexto é de busca, está só ágil na forma.

### Qualidade técnica não é desperdício

Lote pequeno pede testes automatizados, integração contínua e desenho que permita apagar o experimento. Sem isso, cada volta do ciclo fica mais cara, e o time passa a ter medo de aprender. Dívida irresponsável não acelera o Lean; ela estanca o próximo experimento.

Há atalhos conscientes: código de spike isolado, sem compromisso de manutenção, com prazo de vida. O atalho precisa estar marcado. O que não pode é o atalho não marcado virar o núcleo do sistema.

## Uma sequência que funciona

1. Hipótese e limiar.
2. Escolha do tipo de MVP.
3. Fluxo ágil para construir só isso, com pronto explícito.
4. Medição durante a janela, sem mudar o artefato todo dia (senão a medida não tem objeto).
5. Decisão: perseverar, ajustar solução, ou pivotar estratégia.
6. Limpeza: desligar o que era descartável, ou endurecer o que vai ficar (monitoração, acesso, documentação, suporte).

O passo 6 é o que separa time adulto de time que acumula pilotos zumbi.

## Armadilhas

- MVP como desculpa para lançar qualidade inaceitável em fluxo que já é crítico.
- Vários tipos de pivot na mesma frase, sinal de que a estratégia nova também não foi escolhida.
- Sprint cujo objetivo é “avançar o projeto”, sem resultado observável.
- Mudar o experimento no meio da janela de medida.
- Abandonar engenharia porque “é só um teste”.
- Nunca matar o piloto: o portfólio vira cemitério de MVP com usuário esquecido dentro.

## Checklist

- [ ] O MVP está ligado a uma hipótese e a um tipo (concierge, wizard, fatia, oferta, spike).
- [ ] Está dito se o artefato será descartado ou endurecido.
- [ ] Qualidade mínima combina com o risco de quem usa de verdade.
- [ ] Pivot, se houver, cita evidência, estratégia nova e o que se conserva.
- [ ] O fluxo ágil tem limite de trabalho em progresso e definição de pronto.
- [ ] A janela de medida não é sabotada por mudança diária do que se mede.
- [ ] Pilotos encerrados foram desligados de fato.

## Para ir além

- Eric Ries — *The Lean Startup* (MVP e catálogo de pivots).
- Kent Beck e o Manifesto Ágil — princípios, para separar ágil de ausência de prática.
- Jeff Patton — *User Story Mapping*.
- Jez Humble e David Farley — *Continuous Delivery*, para o motor técnico do lote pequeno.
