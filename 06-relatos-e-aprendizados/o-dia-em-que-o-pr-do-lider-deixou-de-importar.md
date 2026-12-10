# O dia em que o PR do líder deixou de importar

Parte de [Relatos e aprendizados](./README.md).

> **Contexto.** Engenheiro promovido a engineering manager. Aprendizado dos primeiros meses no papel, revisto cerca de quatro anos depois.
>
> **Referência.** Caso baseado em um [relato publicado no LinkedIn](https://www.linkedin.com/feed/update/urn:li:activity:7534951180750434304/).

## O caso

### Situação

Um engenheiro com anos de boa entrega técnica assume a gestão do próprio time. O código era onde ele se sentia competente e seguro. A nova função trazia agenda cheia, resultado indireto e pouco retorno imediato.

### Comportamento

Nos primeiros meses, o novo EM continuou atuando como engenheiro:

- revisava todos os PRs/MRs e opinava em todas as decisões técnicas;
- pegava tarefas do sprint com a justificativa de que “se eu fizer, vai ser mais rápido”;
- começava tarefas que não conseguia terminar e passava a etapa final para alguém do time.

A intenção declarada era aliviar a carga do time.

### Efeitos

- **Fluxo.** Quanto mais o líder codava, menos o time andava. A review dele virou gargalo.
- **Retrabalho.** Os handovers recorrentes custavam mais tempo do que se a pessoa do time tivesse feito a tarefa desde o início.
- **Confiança.** O time leu a presença do líder no código como falta de confiança na entrega dele.
- **Desenvolvimento.** As tarefas que o líder assumia eram justamente as que alguém do time precisava fazer para crescer.

### Ponto de virada

Em uma 1:1, um liderado direto disse que, quando o gestor entrava para codar, o time sentia que ele não confiava na entrega. O líder via ajuda; o time via insegurança.

A partir daí, o EM reconheceu duas coisas. A primeira: o entregável dele tinha mudado. Antes era código em produção. Agora era contexto para o time, pessoas destravadas, processo organizado e uma leitura estratégica que quem está no operacional não consegue fazer. A segunda: manter a mão no código servia mais ao conforto e à identidade dele do que ao time. Por trás disso havia uma dúvida comum na transição: “e se a gestão não der certo e eu precisar voltar a codar?”.

### Desfecho

O líder saiu do caminho crítico de entrega, pediu desculpas ao time pela fase anterior e agradeceu o feedback que provocou a mudança.

## O que o caso ensina

**O entregável mudou, e a métrica pessoal não acompanhou.** Como engenheiro, o retorno era imediato: PR aprovado, deploy feito. Como EM, o resultado é indireto e lento: uma pessoa que decide melhor daqui a três meses. Quem ainda mede o próprio dia por código entregue volta para o código toda vez que se sente improdutivo.

**Ajudar e confiar não são a mesma coisa para quem recebe.** Quando o líder assume uma tarefa, o time interpreta a ação, não a intenção.

**A agenda de gestor não comporta o fluxo inteiro de uma tarefa.** O líder começa, é puxado para reuniões e entrega pela metade. O handover custa caro e ainda bloqueia quem herda a tarefa.

**Cada task “rapidinha” rouba um aprendizado.** A tarefa que o líder faz mais rápido é a que alguém do time precisava fazer para crescer.

**O medo de perder a identidade técnica é real, e dá para tratar.** Manter a mão no código como seguro contra uma possível volta tem um custo alto, e quem paga é o time.

## Sinais de que está acontecendo com você

- Você é revisor obrigatório de quase todo PR, ou o time espera a sua review para mergear.
- Você pega tarefas do sprint “porque é mais rápido eu fazer”.
- Você abre PRs que outra pessoa precisa terminar porque a sua agenda não deixou.
- O time passou a perguntar antes de decidir coisas que já sabe decidir.
- Você se sente produtivo nos dias em que codou e vazio nos dias de 1:1 e alinhamento.
- Ninguém te diz nada disso. Silêncio sobre o seu código não é aprovação.

## O que fazer

**Nos primeiros 90 dias como líder:**

- Resista ao impulso de pegar a task “rapidinho”. Se a tarefa é urgente, pareie com quem vai fazer em vez de fazer por cima.
- Saia do caminho crítico. Não pegue nada que bloqueie entrega do sprint.
- Troque “eu reviso” por “quem revisa?”. Ajude o time a definir critérios de review que não dependam de você.
- Pergunte diretamente em 1:1: “quando eu entro no código, como isso chega para você?”. A resposta pode doer; ouça até o fim.

**Para manter o repertório técnico sem atrapalhar:**

- Escolha trabalho técnico fora do caminho crítico: prova de conceito, ferramenta interna, leitura de design doc, investigação de incidente junto com o time.
- Participe de revisões de arquitetura como quem faz perguntas, não como quem dá a resposta.

**Para mudar a métrica pessoal:**

- No fim da semana, anote quem você destravou, que decisão saiu melhor por causa de um contexto que você deu e que risco você enxergou antes do time. Esse é o novo “código no ar”.

## Perguntas para reflexão

- Quando foi a última vez que alguém do time terminou algo que você começou?
- Se você sumisse por duas semanas, o que travaria? Isso deveria travar?
- O que custa mais para largar: o código ou o ego?
- O que o time ganharia se você parasse de revisar todos os PRs amanhã?

## Conexões

- A diferença entre tech lead, engineering manager e head está em [O Líder de Times de Tecnologia](../01-o-lider-de-times-de-tecnologia/README.md).
- Delegação e o custo de concentrar decisões aparecem em [Tipos de líder](../01-o-lider-de-times-de-tecnologia/tipos-de-lider.md) e em [Habilidades e competências](../01-o-lider-de-times-de-tecnologia/habilidades-e-competencias.md).
- A agenda que não comporta o fluxo inteiro de uma tarefa é tema de [Autogestão](../01-o-lider-de-times-de-tecnologia/autogestao.md).
- O quanto delegar depende de onde o time está, assunto de [Maturidade das equipes](../01-o-lider-de-times-de-tecnologia/maturidade-das-equipes.md).
