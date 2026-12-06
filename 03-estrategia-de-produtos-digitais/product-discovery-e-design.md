# Product discovery e design

Parte do manual [Estratégia de Produtos Digitais](./README.md).

Product discovery é o trabalho de descobrir, com evidência, se vale a pena construir algo e de que forma. Design é o meio de tornar as opções concretas o bastante para serem criticadas por quem usa e por quem opera, antes que o custo de mudar fique alto.

Marty Cagan destaca quatro riscos. Se algum deles estiver alto, construir em escala é aposta cega:

| Risco | Pergunta |
| --- | --- |
| Valor | Alguém precisa disto o suficiente para mudar de comportamento? |
| Usabilidade | A pessoa consegue usar? |
| Viabilidade (negócio) | Isto funciona para a operação, a margem, a lei, a marca? |
| Factibilidade | Sabemos construir e manter com a tecnologia e o time que temos? |

Discovery não é fase que termina no kickoff. É um fluxo contínuo ao lado da entrega. Teresa Torres descreve o hábito: contato semanal com usuário, entrevistas com história recente, e uma árvore que liga resultado a oportunidades e a soluções.

## Por que isso importa

Entrega sem discovery otimiza o cumprimento de especificação. O time pode estar no prazo e o produto pode estar errado. Discovery sem entrega vira pesquisa infinita e cinismo da engenharia. O ofício é alternar os dois no mesmo time, com decisões registradas.

O tech manager entra sobretudo em factibilidade e em viabilidade operacional, e tem dever de perguntar dos outros riscos quando o produto empurra construção cedo. “Dá para fazer” não responde “deve ser feito”.

## Árvore de oportunidade e solução

Uma estrutura simples, de cima para baixo:

1. **Resultado.** A mudança de comportamento ou de operação que a estratégia pediu. Exemplo: reduzir retrabalho de conciliação.
2. **Oportunidades.** Dores, desejos e obstáculos reais, vindos de pesquisa. Não features.
3. **Soluções.** Várias por oportunidade, incluindo não software.
4. **Experimentos.** O teste mais barato da premissa mais arriscada de uma solução.

```text
Resultado
 └── Oportunidade (do usuário ou da operação)
      ├── Solução A
      │    └── Experimento
      └── Solução B
           └── Experimento
```

A árvore impede o salto de “meta do trimestre” para “lista de histórias”. Também impede que cada ideia nova nasça órfã: ou ela pendura numa oportunidade real, ou espera.

Mantenha a árvore curta. Uma oportunidade por vez em foco. Árvore que tenta desenhar o produto inteiro não é ferramenta de discovery; é mapa mental.

## Dual track

Em dual track, descoberta e entrega andam em paralelo:

- O track de discovery gera decisões: seguir, ajustar, matar.
- O track de delivery constrói o que já teve risco principal reduzido, e devolve aprendizado de produção (dado, incidente, comportamento real).

O mesmo squad pode fazer os dois. Separar “time de discovery” e “time de delivery” de forma permanente cria repasse de especificação e perda de contexto. Separe só quando houver razão de capacidade, e mesmo assim com gente compartilhada e artefato único.

Uma semana saudável contém alguma entrevista ou análise de uso, algum experimento ou spike, e entrega de fatia já decidida. Se durante um mês inteiro só há entrega de backlog antigo, o discovery parou, mesmo que o rito de agile continue.

## Design no discovery

Design aqui não é o passo de “deixar bonito” depois que as histórias foram escritas. É investigação:

- enquadrar a tarefa e a situação;
- desenhar mais de um fluxo;
- prototipar na fidelidade que a dúvida pede;
- testar com gente real;
- especificar estados que a engenharia precisaria inventar sozinha: vazio, erro, permissão, espera, retomada.

Detalhe de interação pode esperar a solução escolhida. A estrutura da tarefa não pode. Mais método em [Aplicação de Design Thinking](../02-it-creative-strategy/aplicacao-de-design-thinking.md) e em [CX / UX](../02-it-creative-strategy/cx-ux.md).

Engenharia no discovery faz spike, avalia dado disponível, aponta custo de operação e diz quando o protótipo mente sobre a arquitetura. Product manager conduz o risco de valor e a coerência com a estratégia. As três vozes decidem melhor juntas do que em esteira.

## Como escolher o próximo experimento

Liste premissas da solução favorita. Classifique risco e incerteza. Teste primeiro o que é muito arriscado e pouco sabido.

Exemplos de premissa:

- “O analista confia num identificador sugerido automaticamente.”
- “O dado chega da maquininha no mesmo dia.”
- “O volume de exceção cabe em duas pessoas.”

O teste da terceira pode ser uma semana de operação manual contando casos. O teste da segunda pode ser uma amostra de eventos, não um aplicativo. O teste da primeira pode ser um protótipo com casos reais anonimizados.

Escreva antes: o que veremos, em que janela, e que resultado nos faz parar ou seguir. Experimento sem limiar vira ilustração.

## Discovery em ambiente corporativo

Há contextos em que “falar com o cliente toda semana” esbarra em acesso, marca, regulação ou venda complexa. Adapte o contato, não abandone a evidência:

- quem usa de fato dentro do cliente, não só quem assina;
- time de suporte e de implantação, com gravação e motivo de chamado;
- dados de comportamento já existentes;
- piloto com um recorte nomeado, com critério de saída.

Diga o viés de cada fonte. Suporte mostra a dor de quem não conseguiu, não a de quem flui em silêncio.

## Armadilhas

- Discovery como fase de projeto que produz um PRD enorme e depois se desliga.
- Entrevista de opinião (“você queria essa feature?”).
- Uma solução na árvore, escolhida antes da oportunidade.
- Experimentos que não podem matar a ideia porque o anúncio já foi feito.
- Engenharia fora da sala até a estimativa.
- Confundir spike técnico com prova de valor. O spike mostra que dá para construir, não que alguém precisa.

## Checklist

- [ ] Os quatro riscos foram nomeados para a iniciativa atual, com o mais alto explícito.
- [ ] Há uma árvore curta: resultado, oportunidade, mais de uma solução, experimento.
- [ ] O experimento tem limiar de seguir ou parar, escrito antes.
- [ ] Produto, design e engenharia participam do discovery, não só do repasse.
- [ ] Entrou evidência de comportamento recente, não só briefing de área.
- [ ] O track de entrega desta semana constrói algo cujo risco principal já foi olhado.

## Para ir além

- Marty Cagan — *Inspired* (quatro riscos) e *Empowered*.
- Teresa Torres — *Continuous Discovery Habits*.
- Jeff Gothelf e Josh Seiden — *Lean UX*.
- Alberto Savoia — *The Right It* (prototipar a premissa, não o produto inteiro).
