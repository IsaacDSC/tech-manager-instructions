# Maturidade das equipes

Parte do manual [O Líder de Times de Tecnologia](./README.md).

Maturidade da equipe é o quanto o time sustenta resultado sem o engineering manager no meio de cada decisão. Um time júnior de verdade precisa de direção perto do trabalho. Um time preparado segura o problema, a qualidade, a operação e a conversa com quem pede, e chama o EM para o que só a gestão desbloqueia: contexto, pessoas, prioridade entre times e risco que a squad não pode aceitar sozinha.

Senioridade das pessoas e maturidade da equipe não são a mesma medida. Um time de seniores pode esperar o EM para toda escolha e esconder desacordo. Um time com gente júnior pode subir de nível se o sistema de trabalho for explícito: problema escrito, definição de pronto, revisão, e permissão real para pedir ajuda. O EM mede o sistema. O nível de cada pessoa entra no plano de desenvolvimento, em [Habilidades e competências](./habilidades-e-competencias.md), e muda o quanto de direção cabe na semana.

## Por que isso importa

Sem um nível nomeado, o EM oscila. Trata um time dependente como se já fosse dono do resultado, e chama de autonomia o que é abandono. Ou trata um time preparado como se ainda precisasse de aprovação em toda história, e chama de qualidade o que é gargalo.

O nível também diz o que treinar agora. Evoluir tudo ao mesmo tempo não cabe. Um trimestre sobe uma dimensão, com evidência, e as outras só não podem piorar.

## O que se mede

Seis dimensões. O nível do time é o da dimensão mais fraca que o serviço não aguenta, não a média. Um time pode ser autônomo em entrega e dependente em operação. O plantão revela qual dos dois é real.

| Dimensão | Pergunta do EM |
| --- | --- |
| Problema | O time explica para quem é o trabalho e o que fica de fora, sem o EM na sala? |
| Entrega | O incremento atravessa o fluxo com definição de pronto, ou só sai quando alguém sênior revisa tudo? |
| Operação | Incidente, alerta e custo têm dono no time, ou sobem sempre para o EM? |
| Decisão | O time decide o reversível e escala o irreversível, ou espera autorização? |
| Interface | Quem pede ouve trade-off do time, ou só ouve o EM? |
| Aprendizado | Erro vira ação no sistema, e as pessoas se desenvolvem no fluxo, ou o feedback mora só na avaliação? |

## Os quatro níveis

| Nível | O time, na prática | O EM, na prática |
| --- | --- | --- |
| 1. Dependente | Executa tarefa bem especificada. O problema, o padrão de qualidade e o mundo fora da squad ainda estão com o EM ou com o tech lead. | Direciona de perto. Escreve contexto, senta na revisão, segura o stakeholder e ensina o padrão no trabalho, não em slide. |
| 2. Orientado | Entrega com o problema e o “pronto” claros. Trava em conflito, desenho arriscado e conversa política. Pede ajuda, às vezes tarde. | Coach. Deixa o time propor, revisa antes de sair o que é arriscado, e vai saindo das reuniões que o time já consegue conduzir. |
| 3. Autônomo | Dono de um resultado e de um serviço. Decide dentro da fronteira. Avisa antes de quebrar. Explica trade-off sem o EM traduzir. | Gestor do sistema. Combina resultado e restrição, olha fluxo, pessoas e risco, e para de ser roteador de pedido. |
| 4. Multiplicador | Melhora o que está além da própria fila: forma gente, sobe a barra de times vizinhos, antecipa o risco do domínio. | Sponsor. Aponta o próximo limite da organização, protege o foco e prepara quem pode liderar no lugar. |

Nível 4 não é “time sem gestor”. É time cuja folga de maturidade cabe em problema maior. Se a folga vira escopo infinito, o nível cai por exaustão.

Um time novo, ou um time majoritariamente júnior, começa em geral no 1 ou no 2. Isso não é defeito. É o diagnóstico que escolhe o estilo de liderança. A troca de estilo por prontidão da tarefa está em [Tipos de líder](./tipos-de-lider.md) e em [Teorias e abordagens](./teorias-e-abordagens.md).

## Como o EM mede

Medição é evidência de seis semanas, não nota de feeling. Uma vez por trimestre, ou quando a composição muda (várias pessoas novas, domínio novo, sequência de incidentes), o EM preenche uma folha com o tech lead. Dura uma hora.

Para cada dimensão:

1. Qual nível descreve as últimas seis semanas?
2. Qual fato sustenta isso? Uma decisão, um incidente, uma reunião com stakeholder, um pull request, uma retrospectiva.
3. Qual fato empurra para o nível de baixo? O contraexemplo impede autoengano.
4. Qual comportamento único o time treina até a próxima leitura?

A folha fica escrita. Na leitura seguinte, a primeira linha é se o comportamento aconteceu.

### Sinais que contam

| Se você vê isto | O nível provável nessa dimensão |
| --- | --- |
| História sem problema, estimativa pedida no mesmo dia, EM reescreve o que o time vai dizer ao stakeholder | Dependente |
| O time quebra o trabalho e pede revisão do desenho arriscado; o EM ainda entra quando o pedido muda no meio da semana | Orientado |
| O time recusa ou corta escopo com critério, publica decisão, e o incidente gera ação com dono | Autônomo |
| Outro time copia um padrão daqui; alguém do squad facilita uma decisão que antes era do EM; o risco do próximo trimestre já está nomeado | Multiplicador |

### O que não usar como medida

- Velocity, pontos ou quantidade de pull requests. Sobem com jogo de número e com herói.
- Pesquisa de “quão maduros somos”. O time responde o nível que acha que o EM quer ouvir.
- Título das pessoas. Três seniores sem acordo de pronto continuam dependentes da pessoa mais falante.
- Um bom mês isolado. Maturidade é repetição sob pressão: incidente, pedido urgente, ausência do EM por uma semana.

O teste simples de ausência: se você sair cinco dias úteis, o que para? Se para a prioridade, a revisão crítica e qualquer não para fora, o time está no 1 ou no 2, mesmo que a sprint feche quando você está presente.

## Como trabalhar cada nível

O erro comum é cobrar o comportamento do próximo nível sem instalar a condição. Autonomia se treina com fronteira, revisão combinada e um não que o time viu você sustentar. Discurso de ownership sem isso vira culpa.

### 1. Dependente

O que está na mesa: tarefa clara ainda não existe, o padrão de qualidade está na cabeça de uma pessoa, e o mundo externo só fala com o EM. Gente júnior concentra essa cena, e um time antigo tratado como fábrica de ticket também.

O que o EM faz na semana:

- Escreve o problema, quem usa, o que fica de fora e a definição de pronto, em menos de uma página. O time executa isso, não um épico aberto.
- Participa das revisões que ensinam a barra: teste, erro, observabilidade, segurança. Diz o critério em voz alta para a próxima vez ser do time.
- Está na sala com o stakeholder. O time observa como um não é dito e como um trade-off é explicado. Ainda não empurre essa conversa sozinho.
- Quebra o trabalho até caber em poucos dias. Lote grande, para quem ainda não vê o sistema, vira paralisia ou herói.
- Faz 1:1 curto e frequente. A pergunta é “onde você travou e o que tentou”, não “por que não tomou a decisão”.
- Combina o degrau de delegação de cada pessoa. A escada está em [Habilidades e competências](./habilidades-e-competencias.md).

O que parar: cobrar “seja mais owner” e sumir. Também parar de refazer em silêncio o trabalho do time. Se você reescreve à noite, o padrão nunca fica transferido.

Sobe para orientado quando, por várias semanas, o time entrega fatias com o pronto combinado e traz dúvida antes do prazo estourar, sem você especificar o passo a passo.

### 2. Orientado

O time anda com mapa. Ainda precisa de alguém para o desenho que pode dar prejuízo, para o conflito e para a mudança de rumo no meio da semana.

O que o EM faz na semana:

- Pede a proposta antes de dar a resposta. “Como vocês fariam?” e só então o ajuste. Decisão reversível volta para o time com o critério escrito.
- Revisa antes de sair o que é difícil de desfazer: modelo de dados, contrato externo, mudança de permissão, fila que alguém vai operar de madrugada.
- Sai de uma reunião recorrente por vez. Quem fica conduz, e você lê a nota depois. Se a nota não existir, a reunião ainda é seu teatro.
- Coloca uma pessoa por vez na conversa com quem pede, com você ao lado, num assunto que ela domina. Na seguinte, ela abre e você só entra se o trade-off fugir da fronteira.
- Trata pedido urgente como troca visível de escopo. O time vê que o sistema tem limite, e começa a usar o mesmo gesto.
- Na retrospectiva, uma ação só, no sistema. O rito de separar culpa de causa está em [Inteligência emocional e neurociência](./inteligencia-emocional-e-neurociencia.md).

O que parar: aprovar o que o time já sabe decidir. Cada aprovação dessas ensina que a proposta não vale até você falar.

Sobe para autônomo quando o time corta escopo ou diz não com o critério da estratégia, opera o próprio incidente até a ação de sistema, e uma semana sem você não muda a prioridade.

### 3. Autônomo

O time é dono de um resultado. O EM que continua no meio vira atraso. O EM que some de vez deixa pessoas sem carreira, fronteira sem defesa e acúmulo de risco político.

O que o EM faz na semana:

- Combina resultado do trimestre e restrição: confiabilidade, custo, prazo externo, o que não se negocia. O caminho é do time.
- Olha o sistema, não a tarefa: onde o trabalho espera, qual fração da capacidade é interrupção, se o plantão cabe, se a dívida tem lugar na fila.
- Mantém 1:1 de carreira e feedback. Autonomia de entrega não substitui gestão de pessoas.
- Sobe só o que a squad não pode resolver: dependência de outro departamento, exceção de política, conflito de prioridade entre times.
- Pede que decisão e premissa fiquem escritas. Memória do time não pode ser a sua cabeça.
- Observa quem já consegue segurar um pedaço do seu papel. Delega esse pedaço de propósito, com revisão depois, não antes.

O que parar: ser o canal obrigatório de todo pedido. Se o stakeholder só consegue resposta passando por você, o nível 3 ainda não está na interface.

Sobe para multiplicador quando sobra capacidade real, não hora extra, e o domínio do time já limita outros times. Sem folga, “multiplicar” é só mais um projeto.

### 4. Multiplicador

O time preparado empurra a organização: um padrão de revisão que o vizinho adota, uma pessoa que passa a liderar outro grupo, um risco de arquitetura nomeado antes de virar incidente de vários times.

O que o EM faz na semana:

- Escolhe um limite fora da squad e combina até onde o time entra. Ensinar os outros não pode apagar a operação do próprio serviço.
- Dá palco e autoria a quem faz o trabalho. O EM abre a porta; não apresenta a ideia como se fosse sua.
- Trata sucessão como tarefa: quem facilita, quem fala com diretor, quem segura o plantão difícil. Se só uma pessoa consegue, o nível é frágil.
- Protege o não. Time maduro atrai demanda. Sem corte, a maturidade financia a fila dos outros e adoece.
- Revê a folha de nível mesmo assim. Multiplicador numa dimensão convive com buraco em outra, sobretudo depois de crescimento rápido de escopo.

O que parar: usar o time como elite que absorve todo problema sem dono na empresa. Isso premia maturidade com castigo de carga.

## Quando o nível cai

Queda não é fracasso moral. Acontece quando entram várias pessoas ao mesmo tempo, o domínio muda, o estágio do produto muda, ou uma sequência de incidentes acaba com a folga. O EM nomeia a queda: “nestas duas dimensões voltamos a orientar de perto por um ciclo, por causa disto”. Esconder a queda e cobrar o nível antigo produz vergonha e número falso.

Depois de uma queda, o plano é o do nível real, não o do nível do slide de fim de ano.

## Armadilhas

- Um nível único para seis dimensões. A média esconde o plantão quebrado.
- Promover o time de nível porque o trimestre “precisa de autonomia”.
- Comparar squads pelo número e usar isso para rankear pessoas. A folha é ferramenta do EM e do tech lead, não pódio.
- Confundir silêncio com maturidade. Time que não discorda pode estar com medo, não autônomo.
- Instalar rito de time multiplicador (comitê, guilda, documento longo) num time que ainda não fecha uma fatia com pronto claro.

## Checklist

- [ ] As seis dimensões têm um nível e um fato das últimas seis semanas, mais um contraexemplo.
- [ ] O nível declarado é o da dimensão que o serviço não aguenta, não a média nem o título das pessoas.
- [ ] Há um comportamento só em treino até a próxima leitura, com dono.
- [ ] O estilo do EM nesta semana combina com esse nível: direção, coaching, sistema ou sponsor.
- [ ] Existe uma reunião da qual o EM saiu, ou uma decisão que voltou para o time, de propósito.
- [ ] Se o nível caiu, isso foi dito, e o plano mudou junto.

## Para ir além

- Paul Hersey e Kenneth Blanchard, liderança situacional: prontidão é da tarefa, e o mesmo princípio vale para o time.
- Patrick Lencioni, *The Five Dysfunctions of a Team*, como mapa de confiança e conflito, lido com ceticismo de quem já viu o modelo virar pôster.
- Will Larson, *An Elegant Puzzle*, sobre sistemas de gestão e o que o EM olha quando o time já entrega.
- Camille Fournier, *The Manager's Path*, sobre o que muda no papel conforme o time deixa de precisar de direção tarefa a tarefa.
