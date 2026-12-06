# Tipos, diferenciação e estratégias de uso

Parte do manual [IA na Disrupção dos Negócios](./README.md).

Estratégia de IA é a escolha de poucos casos em que a capacidade muda um resultado que já importa, com um jeito de obter essa capacidade compatível com dado, risco e margem. Não é um portfólio de pilotos para cada área que pediu um copiloto.

Diferenciação vem de onde o modelo encontra algo que outros não têm: contexto da operação, fluxo em que a decisão acontece, dado usado com legitimidade, avaliação melhor, ou integração que o concorrente não consegue copiar só assinando o mesmo fornecedor. O modelo de prateleira, sozinho, commoditiza. Todo mundo pode chamá-lo.

## Por que isso importa

O custo de experimentar caiu. O custo de operar, explicar e sustentar não caiu na mesma proporção. Empresas acumulam demonstrações e poucas entram no fluxo real com dono e métrica. Enquanto isso, um concorrente pode usar a mesma capacidade para mudar prazo, preço ou qualidade de um serviço que o cliente compara.

O tech manager prioriza como prioriza portfólio: diagnóstico, exclusão e capacidade. Uma boa estratégia de IA cabe em poucas apostas com avaliação, mais uma lista explícita do que não será automatizado neste ano.

## Três modos de criar valor

| Modo | O que acontece | Exemplo | Risco típico |
| --- | --- | --- | --- |
| Aumentar a pessoa | O sistema rascunha, busca, resume; alguém competente assina | Copiloto de atendimento com fontes internas e edição humana | Confiança excessiva; queda de ofício |
| Automatizar o trecho | O sistema executa a parte estreita e reversível, com exceção na fila | Classificar anexo e pedir recaptura se a qualidade for baixa | Erro em escala; exceção mal dimensionada |
| Oferta nova | O produto passa a fazer algo que antes não cabia no custo | Análise de um acervo que ninguém lia, como parte do serviço | Prometer precisão que o modelo não tem; dado sem base legal |

Comece pelo primeiro modo quando o custo do erro for alto ou quando o ofício ainda estiver sendo entendido. Passe ao segundo quando a avaliação mostrar um subconjunto seguro. Trate o terceiro como produto, com discovery, não como feature escondida num chatbot.

Dentro de cada modo, diga o trabalho: prever, classificar, extrair, recuperar, gerar, recomendar, agir. “Usar IA” não é trabalho.

## Onde procurar caso, e onde recusar

Procure onde já existe dor medida:

- tempo alto de gente cara em tarefa repetitiva de linguagem ou de classificação;
- acervo interno que não é encontrado na hora da decisão;
- fila cuja ordem ou triagem é palpitel;
- variação grande de qualidade entre quem executa a tarefa;
- dado que já é coletado com legitimidade e que hoje ninguém consegue ler em escala.

Recuse, ou empurre para um desenho muito mais rígido, quando:

- a consequência do erro atinge direito, saúde, crédito, emprego ou segurança, e não há recurso;
- não existe exemplo do que é “bom” (sem isso não há avaliação);
- o dado é sensível e o fluxo proposto o espalha sem necessidade;
- o processo só funciona na demo porque o backstage real é outro;
- o ganho anunciado depende de adoção que ninguém mediu.

Um caso pequeno em produção, com número, vale mais do que cinco pilotos de palco.

## Comprar, adaptar, construir

| Caminho | Quando faz sentido | O que você precisa possuir mesmo assim |
| --- | --- | --- |
| Comprar ferramenta pronta | A tarefa é genérica (reunião, edição, suporte de primeiro nível commoditizado) e o risco de dado está contratualmente fechado | Política de uso, o que pode ser colado ali, critério de desligar |
| Usar modelo de provedor com o seu contexto (prompt, RAG, ferramentas) | A vantagem está no seu acervo e no seu fluxo, não no modelo | Avaliação, fontes, permissão de acesso, custo, fallback |
| Ajustar modelo (fine-tune) ou treinar modelo clássico | O comportamento não aparece com contexto; você tem dado legítimo e métrica | Dado, avaliação, gente que mantém, plano de retreino |
| Construir modelo de base | Quase nunca, para quase toda empresa | — |

A ordem saudável costuma ser: regra ou busca bem feita, depois modelo de provedor com o seu contexto e avaliação, e só então ajuste. Treinar cedo demais é jeito caro de descobrir que o problema era formulário.

Diferenciação não está em ter o modelo exclusivo. Está em:

- caso de uso encaixado no fluxo real, não num chat ao lado;
- dado e permissão bem desenhados;
- avaliação que reflete o erro que a operação sente;
- integração com sistema de registro, com trilha;
- pessoas treinadas para usar e para discordar do sistema.

Um concorrente copia o fornecedor em um trimestre. Copia mal o fluxo, o dado legítimo e a avaliação se esses forem de fato seus.

## Estratégia de portfólio

Escreva uma página:

1. **Diagnóstico.** Onde o custo de trabalho cognitivo ou de previsão trava a estratégia do negócio.
2. **Apostas.** No máximo três, cada uma com modo (aumentar, automatizar, oferta), métrica de valor, métrica de guarda e dono.
3. **Padrões.** Um corredor técnico: provedor aprovado, o que é proibido colar, exigência de avaliação, log, desligamento.
4. **Exclusões.** Decisões que não serão automatizadas neste ciclo, mesmo com pressão.
5. **Capacidade.** Quem avalia, quem opera, quanto de inferência cabe no orçamento.

Revise a página quando o modelo ou o preço mudarem de patamar. Não revise toda semana por causa de anúncio de produto. Anúncio não é portfólio.

### Métricas que prestam

- Qualidade do resultado na tarefa (acerto, retrabalho, correção humana).
- Tempo efetivo até a conclusão correta, não tempo até a primeira resposta.
- Taxa de aceitação cega (se todo mundo aceita sem ler, o “aumento da pessoa” já morreu).
- Custo por caso, incluindo revisão humana.
- Incidentes e reclamações atribuíveis ao sistema.
- Adoção por quem faz o trabalho, não só conta criada.

“Número de prompts” é vaidade, a menos que a hipótese seja especificamente de adoção de uma ferramenta interna — e mesmo aí precisa vir com qualidade.

## Como não se tornar refém

- Evite espalhar dado em dez ferramentas shadow. Ofereça um caminho oficial bom o bastante para o atalho perder graça.
- Mantenha avaliação sua, com casos seus. Se só o fornecedor mede, só o fornecedor sabe se você pode trocar.
- Desenhe a integração com uma camada sua (orquestração, permissão, log), para trocar modelo sem reescrever o processo.
- Guarde o que é segredo de negócio fora de prompt em ferramenta não aprovada. Isso é gestão, não paranoia.
- Tenha fallback que não depende do provedor: fila humana, regra antiga, degradação explícita. Provedor cai, preço muda, política muda.

## Disrupção com frieza

Pergunte, uma vez por semestre, olhando a estratégia do produto:

- Que parte do nosso valor é trabalho cognitivo que ficou barato?
- Se um concorrente entregar isso “bom o suficiente” incluso no preço, o que ainda é razão de compra?
- Que oferta nova o nosso contexto permite, que um modelo genérico sem a nossa operação não entrega?

A resposta pode ser “menos do que o mercado diz”. Também pode ser “o nosso prazo de resposta deixa de ser defensável”. As duas são úteis. Nenhuma exige reescrever a empresa em torno de um chat.

## Armadilhas

- Um copiloto por departamento, sem caso, sem avaliação, sem dono.
- Achar que fine-tuning cria vantagem quando o problema é processo.
- Automatizar o caso médio e não dimensionar a exceção, que é onde o custo volta.
- Medir adoção e não correção.
- Trocar de fornecedor todo mês atrás da novidade, sem camada própria.
- Ignorar o modo “aumentar a pessoa” e prometer autonomia porque autonomia impressiona mais na demo.

## Checklist

- [ ] Cada aposta tem modo, trabalho (classificar, gerar, agir…), dono e métrica de guarda.
- [ ] O caminho (comprar, contextualizar, ajustar, construir) tem justificativa.
- [ ] A avaliação é nossa, com casos nossos.
- [ ] Há fallback se o modelo ou o provedor falhar.
- [ ] O que não será automatizado está escrito.
- [ ] Custo de inferência em volume real cabe na margem do serviço.
- [ ] A diferenciação descrita continua de pé se o concorrente assinar o mesmo modelo.

## Para ir além

- [Introdução à IA](./introducao-a-ia.md) para o vocabulário usado aqui.
- Estratégia de produto em [Visão e estratégia](../03-estrategia-de-produtos-digitais/visao-e-estrategia.md): IA não substitui diagnóstico.
- Avaliações públicas e relatórios técnicos do seu provedor, lidos ao lado do contrato de dados.
