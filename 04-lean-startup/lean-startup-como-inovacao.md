# Lean Startup como ferramenta de inovação

Parte do manual [Lean Startup](./README.md).

Inovação, neste manual, é uma novidade que cria valor sustentado: para quem usa, e de um jeito que a organização consegue manter. Ideia sem uso não é inovação. Lançamento sem aprendizado é aposta. O Lean Startup é uma ferramenta para reduzir essa aposta quando o incerto é o valor, o canal, o segmento ou o modelo — não quando o incerto é só a data de uma solução já compreendida.

Eric Ries definiu startup como instituição humana desenhada para criar produto ou serviço em condições de incerteza extrema. O ponto importante para o tech manager: a definição não exige garagem. Exige incerteza. Um squad dentro de um banco, de um hospital ou de uma indústria pode estar nessa condição numa aposta nova e, no mesmo trimestre, estar em execução certa noutro sistema. A ferramenta acompanha a condição, não o crachá.

## Por que isso importa

O plano clássico de projeto presume que o problema, a solução e o modelo já são conhecidos. Quando são, planejamento detalhado economiza retrabalho. Quando não são, o plano detalhado só detalha uma fantasia. Meses depois, o software corresponde ao documento e não corresponde ao comportamento das pessoas.

O método enxuto ataca esse desperdício com aprendizado validado: evidência de que uma hipótese sobre comportamento ou negócio é mais verdadeira ou mais falsa do que era antes do teste. Opinião de comitê, aplauso de demo e vaidade de cadastro não contam como validação.

## O ciclo construir–medir–aprender

A ordem de execução é construir, medir, aprender. A ordem de planejamento é o inverso.

1. **Aprender.** Qual decisão precisamos tomar? O que teria de ser verdade?
2. **Medir.** Que comportamento observável, em que janela, mudaria essa decisão?
3. **Construir.** Qual é o menor artefato que gera essa medida com honestidade?

Começar pelo build porque o time “precisa produzir” inverte o método e conserva o desperdício com vocabulário novo.

```text
Planeje assim:   aprender → medir → construir
Execute assim:   construir → medir → aprender
Decida:          perseverar, ajustar ou pivotar
```

Cada volta do ciclo deve reduzir uma incerteza específica. Se depois do ciclo a discussão está igual, o artefato não testou a premissa, a métrica não distinguia nada, ou ninguém tinha permissão para mudar de rumo.

## Hipótese

Uma hipótese de Lean Startup é uma frase falsificável:

“Acreditamos que \[pessoa\] vai \[comportamento\] porque \[motivo\]. Saberemos que estamos certos se \[métrica\] atingir \[limiar\] em \[janela\].”

Exemplo: “Acreditamos que o analista de uma loja com um caixa vai aceitar a sugestão automática de conciliação sem abrir planilha. Saberemos que estamos certos se, num piloto de dez lojas por duas semanas, pelo menos sete fecharem o dia usando só a sugestão em 80% dos casos.”

Sem pessoa, comportamento e limiar, a frase é visão. Visão inspira. Hipótese se testa.

Separe hipótese de valor (“alguém quer”) de hipótese de crescimento (“o uso se espalha por este canal”) e de hipótese de modelo (“o custo de servir cabe na margem”). Acertar a primeira não prova as outras. Escalar aquisição em cima só da primeira é o erro de growth prematuro.

## Contabilidade da inovação

Ries propõe tratar progresso de inovação de forma diferente do progresso de operação. Em operação, avanço é previsibilidade: prazo, custo, defeito, eficiência. Em busca, avanço é aprendizado: premissas testadas, risco reduzido, decisão de perseverar ou pivotar tomada com evidência.

Na prática, um quadro de inovação honesto mostra:

| Hipótese | Artefato | Métrica e limiar | Resultado | Decisão |
| --- | --- | --- | --- | --- |
| Valor da sugestão automática | Piloto em 10 lojas | 7/10 fecham sem planilha em 80% dos casos | 4/10 | Não perseverar nesta solução; entrevistar as 6 que voltaram à planilha |

Isso é contabilidade. “Estamos aprendendo muito” sem linha na tabela não é.

O tech manager traduz isso para quem cobra percentual de conclusão. Percentual de um escopo inventado sobe mesmo quando a hipótese morreu. A tabela acima pode mostrar 100% do experimento e uma má notícia útil. A má notícia é o progresso.

## Aprendizado validado e seus sósias

Conta como aprendizado validado:

- comportamento real diante de uma escolha com alguma consequência (tempo, dinheiro, troca de hábito, dado verdadeiro);
- comparação com um limiar definido antes;
- interpretação que aponta a próxima decisão.

Não conta:

- entrevista em que a pessoa diz que compraria;
- reação positiva numa demo interna;
- volume de acesso gerado por tráfego pago sem retenção;
- ter “entregue o MVP” se ninguém definiu o que ele provaria.

Entrevista continua útil para formular hipótese. Ela só não fecha a hipótese de valor sozinha.

## De onde vem a ferramenta

O método junta peças que já existiam:

- pensamento enxuto: reduzir desperdício, lote pequeno, ver o fluxo;
- customer development, de Steve Blank: sair do prédio, buscar o modelo, não só executar;
- desenvolvimento ágil: iterar em software de verdade;
- ciência elementar: hipótese, medida, disposição de estar errado.

Você não precisa adotar o livro inteiro como religião para usar o ciclo. Precisa adotar a disciplina do limiar e da decisão.

## Quando é inovação de verdade e quando é melhoria

Melhoria de processo conhecido (“reduzir um passo de um fluxo que já tem volume”) pode usar experimento e ainda assim não precisar do aparato completo de startup. O critério é a incerteza. Se você já sabe o que é valor e está otimizando, chame de experimento de otimização, meça, siga. Reserve a linguagem de busca para quando o problema, o segmento ou o modelo ainda podem cair.

Inflacionar tudo a “inovação Lean” cansa a organização e esvazia a palavra na hora em que uma aposta real precisar de regra diferente.

## Armadilhas

- Começar pelo produto mínimo e só depois inventar a métrica que ele “provou”.
- Chamar opinião de aprendizado validado.
- Cobrar inovação com indicador de eficiência do trimestre (custo, prazo, utilização do time) e nenhuma linha de hipótese.
- Nunca decidir. O ciclo vira hobby.
- Usar o método para evitar compromisso de qualidade em sistema que já afeta gente de verdade.

## Checklist

- [ ] A incerteza está nomeada: valor, canal, segmento, modelo ou técnica.
- [ ] A hipótese tem pessoa, comportamento, métrica, limiar e janela.
- [ ] O artefato foi escolhido a partir da métrica, não o contrário.
- [ ] Há uma tabela de hipóteses com decisão, não só um backlog.
- [ ] Está claro o que conta como progresso para quem patrocina.
- [ ] Sabemos se este esforço é busca ou melhoria de algo já conhecido.

## Para ir além

- Eric Ries — *The Lean Startup*.
- Steve Blank — *The Four Steps to the Epiphany* e *The Startup Owner's Manual*.
- Ash Maurya — *Running Lean* (canvas e sequência prática de hipóteses).
