# Product-market fit e métricas de acompanhamento

Parte do manual [Estratégia de Produtos Digitais](./README.md).

Product-market fit é o ponto em que um produto serve um mercado específico bem o bastante para que o uso se sustente sem depender de heroísmo comercial ou de desconto permanente. Marc Andreessen descreveu a sensação de empurrar algo que o mercado puxa. A sensação não basta para gestão. É preciso evidência de comportamento.

Métrica de acompanhamento é o jeito de não discutir essa evidência só com anedota. Métrica ruim é o jeito de ganhar a discussão e perder o produto.

## Por que isso importa

Declarar encaixe cedo demais escala aquisição, contratação e arquitetura em cima de um vazamento. O tech manager paga a conta: sistemas que não aguentam o volume prometido, time inchado, custo operacional maior que o valor, e a pressão de “não mexer no que vende” quando o que vende ainda não está entendido.

O extremo oposto também existe: ignorar encaixe já obtido e continuar pivotando por tédio estratégico, quebrando quem depende do produto.

## Sinais de encaixe

Nenhum sinal isolado fecha o diagnóstico. Olhe o conjunto, num segmento definido. Encaixe “em geral” costuma ser média que esconde um grupo que ama e outro que nem ativa.

Sinais que importam:

- **Retenção.** As pessoas do segmento voltam ou continuam ativas no ritmo que o problema exige. Problema diário sem uso semanal é alerta. Problema anual não deveria ser cobrado como se fosse rede social.
- **Comportamento de valor.** Elas completam a ação que a estratégia chamou de progresso: pagar, conciliar, publicar, resolver sem chamado.
- **Reposição qualitativa.** Quando o produto falha, as pessoas reclamam com urgência. Indiferença diante da queda é ausência de encaixe, mesmo com base instalada por contrato.
- **Demanda puxada.** Indicação, lista de espera real, expansão dentro do cliente, uso que cresce sem script de vendas forçado.
- **Economia suportável.** O custo de servir, incluindo suporte e infraestrutura, não explode com o uso. Encaixe que quebra a margem não é estratégia.

Sean Ellis popularizou uma pergunta de survey: como você se sentiria se não pudesse mais usar este produto? A faixa de “muito desapontado” acima de 40% virou regra de bolso em vários contextos de produto. Use como pista, não como lei. A pergunta depende de quem responde (usuário ativo já é um filtro), do momento e do tipo de produto. Em software obrigatório da empresa, a pessoa pode ficar desapontada porque o trabalho para, não porque o produto é bom.

### O que não é encaixe

- Pico de cadastro por campanha.
- Pilotos que só andam com acompanhamento manual intenso, se a estratégia promete self-service.
- Contrato ganho por relação comercial, sem uso depois da assinatura.
- Vaidade de imprensa ou de demonstração interna.

## Um conjunto mínimo de métricas

Escolha poucas e dê dono. Um painel de quarenta gráficos é um lugar onde a atenção morre.

### North star

Uma métrica que representa valor entregue ao usuário, não valor extraído dele de forma oportunista. Exemplos de espírito: pedidos concluídos com sucesso, dias fechados sem planilha, documentos aceitos na primeira tentativa.

A north star não é faturamento, embora o negócio precise de faturamento. Receita pode subir com preço, com venda de algo que não é usado, ou com trava contratual. Ela é consequência a vigiar, péssima como único norte de produto.

### Equação

Decomponha a north star em entradas que o time consegue influenciar. Exemplo:

`fechamentos no mesmo dia = contas ativas × vendas conciliáveis × taxa de conciliação automática × (1 − retrabalho)`

Se o time não consegue ver qual termo moveu, a north star vira placar.

### Métricas pirata, com juízo

Dave McClure resumiu um funil de aquisição como AARRR: acquisition, activation, retention, referral, revenue. Útil para não olhar só o topo. Perigoso se virar obrigatório para todo produto. Software interno de uma empresa pode não ter referral nem receita direta; tem adoção, ativação da tarefa, retenção de uso e custo evitado.

Pergunte: onde está o vazamento principal agora? Otimize esse estágio. Otimizar aquisição com retenção quebrada aluga crescimento.

### Guarda

Toda meta de crescimento precisa de uma métrica que não pode piorar: incidente grave, reclamação, custo por transação, tempo de reparo, viés ou taxa de erro de um sistema de IA, acessibilidade. Sem guarda, o time encontra o atalho.

### Qualidade da métrica

- Definição escrita: evento, janela, segmento, o que está excluído.
- Fonte que alguém além do analista consegue explicar.
- Latência conhecida. Métrica que chega três meses depois não opera sprint; opera post-mortem.
- Separação entre leading (comportamento desta semana) e lagging (receita, churn, NPS da relação).

## Como o tech manager usa número

Use métrica para escolher conversa, não para substituir julgamento.

- Se a retenção cai num segmento, a conversa é discovery, não campanha.
- Se a ativação cai depois de um release, a conversa é qualidade e rollback.
- Se o custo por transação sobe com a adoção, a conversa é arquitetura e operação antes de comemorar volume.
- Se dois times otimizam métricas locais que se anulam, a conversa é a equação da north star, não o esforço de cada squad.

Desconfie de meta numérica sem linha de base e sem instrumento. “Aumentar engajamento em 20%” sem definição de engajamento produz implementação oportunista.

Também desconfie de instrumento que muda no meio do trimestre para a meta ficar verde. Mudança de definição é decisão, registrada como quebra de série.

## Encaixe por estágio

| Situação | Postura |
| --- | --- |
| Antes do encaixe | Pouca escala de aquisição; muito contato direto; disposição de mudar o núcleo |
| Sinais mistos | Segmente. Pode haver encaixe num nicho e nenhum fora dele. A estratégia precisa escolher |
| Encaixe obtido | Invista em confiabilidade, margem, canal e expansão coerente; pare de redesenhar o valor central por impulso |
| Encaixe erodindo | Trate como novo diagnóstico. O mercado, a alternativa ou o próprio produto mudou |

## Armadilhas

- Uma métrica só, fácil de hackear.
- North star de vaidade: cadastro, pageview, “usuários tocados pela feature”.
- Survey de fit aplicado a quem não usa, ou só a quem ama, sem dizer o filtro.
- Escalar infraestrutura e headcount no primeiro pico.
- Meta de time que não compõe a equação do produto.
- Ignorar custo de servir porque “é métrica de operações”. Em produto digital, operação é produto.

## Checklist

- [ ] O segmento do encaixe está nomeado; não falamos de “os usuários” em abstrato.
- [ ] Há evidência de retenção e de comportamento de valor, não só de aquisição.
- [ ] A north star representa valor entregue e tem equação com entradas influenciáveis.
- [ ] Existe métrica de guarda ao lado da meta de crescimento.
- [ ] Definição, fonte e dono de cada número principal estão escritos.
- [ ] Sabemos se estamos antes, dentro ou em erosão de encaixe, e o ritmo de escala combina com isso.

## Para ir além

- Marc Andreessen — “The only thing that matters” (product-market fit).
- Sean Ellis — a survey de “muito desapontado” e o contexto em que foi usada.
- Alistair Croll e Benjamin Yoskovitz — *Lean Analytics*.
- Dave McClure — métricas AARRR, como mapa, não como dogma.
- Amoroso cuidado com *How to Measure Anything*, Douglas Hubbard, quando a discussão emperra em “isso não tem número”.
