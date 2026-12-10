# Ciclo de vida do produto e o dia a dia do time

Parte do manual [Estratégia de Produtos Digitais](./README.md).

Produto tem vida. O trabalho certo no início — mudar o núcleo, falar com todo mundo, aceitar processo manual — é o trabalho errado quando milhares de pessoas dependem da estabilidade. O dia a dia do time é a tradução desse estágio em ritmo: o que entra na semana, o que é incidente, o que é descoberta, o que é cuidado com o sistema.

Ciclo de vida não é desculpa para um processo único e pesado “porque já crescemos”, nem para ausência de processo “porque ainda somos startup”.

## Por que isso importa

Aplicar o mesmo rito a todos os estágios produz dois fracassos conhecidos. No produto novo, o rito de escala (comitê, roadmap anual, change board) mata o aprendizado. No produto maduro, o rito de startup (mudança contínua do núcleo, herói, falta de plantão) quebra a confiança de quem já depende dele.

O tech manager ajusta capacidade e expectativa ao estágio, e diz em qual estágio cada produto do portfólio está. Um time só não deveria tratar um produto em introdução e outro em maturidade com a mesma fila, sem proteção de capacidade.

## Estágios e o trabalho dominante

Os nomes clássicos — introdução, crescimento, maturidade, declínio — servem se você descrever o trabalho, não se virar rótulo de slide.

| Estágio | O que o produto pede | Ênfase do time | Erro comum |
| --- | --- | --- | --- |
| Introdução | Aprender se há valor e para quem | Discovery, protótipo, contato direto, arquitetura reversível | Escalar contratação e plataforma cedo |
| Crescimento | Servir a demanda sem perder o valor que encaixou | Confiabilidade, caminho crítico, onboarding, custo unitário | Continuar pivotando o núcleo; ou só empilhar feature |
| Maturidade | Manter valor e eficiência; inovar nas bordas com critério | Operação, dívida, qualidade, otimização, extensão coerente | Parar de ouvir uso real; tratar tudo como projeto novo |
| Declínio ou substituição | Migrar com cuidado ou encerrar | Plano de sunset, comunicação, custo de manter, não investir no núcleo sem retorno | Negar o declínio e reescrever do zero sem rota de saída |

Alguns produtos ficam anos em maturidade e isso é sucesso, não tédio. Software de infraestrutura, obrigação regulatória e sistema de registro pedem excelência de manutenção. Trate essa excelência como estratégia, com gente sênior e métrica de confiabilidade, não como castigo de quem “não está no produto inovador”.

Transição merece anúncio. “A partir deste trimestre o núcleo congela; o foco é latência e custo” muda o que é boa notícia na retrospectiva.

## O dia a dia, independente do estágio

Há um esqueleto de semana que sobrevive aos estágios. O conteúdo de cada bloco muda.

### Intenção

No início da semana o time sabe: qual resultado importa agora, o que está em andamento, o que está explicitamente de fora, quem decide se chegar urgência. Isso pode ser planning curto. O artefato importa menos do que a clareza.

Limite o trabalho em progresso. Fila grande de coisas começadas é o jeito mais comum de parecer ocupado e entregar tarde.

### Construção

Bloco protegido de construção, com revisão de código e definição de pronto que inclui teste, observabilidade e o estado de erro. Interrupção tem canal. Se tudo é interrupção, não há estágio de produto; há plantão mal desenhado.

### Descoberta

Mesmo na maturidade, reserve um fio de contato com uso real: chamado, dado, uma conversa, um teste. O volume cai em relação à introdução; o fio não zera. É assim que o declínio e a oportunidade nova aparecem antes do susto.

### Operação

Incidente tem papel, canal e revisão posterior sem caça às bruxas. A revisão produz uma ação no sistema (alerta, teste, fila, documentação, limite de carga), não só um pedido de atenção. Tendência de incidentes entra na conversa de capacidade. Se o time passa a semana apagando fogo, o roadmap é ficção e precisa ser reescrito.

### Cuidado técnico

Dívida, atualização, segurança e custo têm lugar na fila de forma contínua, não no “trimestre da refatoração”, que nunca chega inteiro. Uma regra explícita de capacidade (por exemplo, uma fatia fixa) sobrevive melhor do que a promessa de encaixar quando der.

### Interface

Uma cadência curta com stakeholders: o que foi aprendido, o que foi entregue, o que mudou de prioridade, qual decisão precisa deles. Evite status diário para gente de fora. Isso consome o time e não aumenta confiança tanto quanto um texto claro e uma demonstração no ritmo certo.

## Um desenho de semana

Adapte os horários; preserve a função.

| Momento | Função |
| --- | --- |
| Segunda, curto | Intenção da semana e riscos |
| Durante a semana | Construção protegida; discovery no fio combinado |
| Review técnica | Qualidade do que está nascendo, não só no fim |
| Demonstração ou nota | Mostrar incremento real a quem precisa ver |
| Retrospectiva quinzenal | Um problema de sistema, uma experiência até a próxima |
| 1:1 | Pessoas, fora do status de projeto |
| Mensal | Estágio do produto, métricas, capacidade, portfólio de dívida |

Retrospectiva que gera dez ações não gera nenhuma. Escolha uma. Acompanhe na seguinte.

## Capacidade com honestidade

A semana real contém: trabalho planejado, interrupção, incidente, reunião, folga e férias. Planejar como se só existisse o primeiro item produz atraso crônico e sensação de fracasso.

Uma prática simples: olhe as últimas seis semanas e estime a fatia média que não foi roadmap. Planeje a próxima com essa fatia já descontada. Urgência acima do padrão troca de lugar com algo visível, não se soma.

## Portfólio no mesmo time

Se o time cuida de um produto em crescimento e de um legado em declínio, escreva a porcentagem de atenção. Sem isso, o legado come a semana por incidente e o produto novo atrasa em silêncio — ou o inverso, e o legado quebra.

Sunset é trabalho de produto. Tem data, comunicação, caminho de migração, métrica de uso residual e só então desligamento. “Desligar um dia” sem migração é como não ter estratégia de fim.

## Armadilhas

- Um framework de processo idêntico para introdução e maturidade.
- Planning que estima o ideal e ignora a média histórica de interrupção.
- Discovery zerado porque “agora é hora de executar”.
- Dívida tratada como falha moral em vez de fila com critério.
- Retrospectiva de desabafo sem mudança de sistema.
- Heroísmo como plano de crescimento. Se o lançamento depende de uma pessoa específica acordada, o estágio de crescimento já começou errado.

## Checklist

- [ ] Cada produto do time tem estágio declarado e ênfase correspondente.
- [ ] A semana tem intenção, limite de trabalho em progresso e lista do que está de fora.
- [ ] Há fio de discovery mesmo fora da introdução.
- [ ] Incidente gera ação de sistema, não só narrativa.
- [ ] Saúde técnica tem capacidade reservada.
- [ ] O plano desconta a interrupção histórica em vez de somá-la depois.
- [ ] Produto em declínio tem plano de sunset ou uma decisão explícita de manter.

## Para ir além

- Marty Cagan — *Inspired*, sobre times de produto e discovery contínuo.
- Will Larson — *An Elegant Puzzle*, sobre sistemas de operação de engenharia.
- *Team Topologies*, para carga e fronteira quando o dia a dia é só coordenação.
- Geoffrey Moore — *Crossing the Chasm*, quando o salto de introdução para mercado mais amplo emperra (leia como mapa de adoção, não como receita universal).
