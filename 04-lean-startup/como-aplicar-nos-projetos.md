# Como aplicar o Lean Startup nos projetos

Parte do manual [Lean Startup](./README.md).

Aplicar Lean Startup num projeto é inserir decisões de aprendizado dentro de uma iniciativa que já tem sponsor, prazo, legado e gente com expectativa de escopo. O método não substitui a gestão do projeto. Ele impede que a gestão do projeto execute com precisão uma hipótese não examinada.

O lugar de entrada não é o rito. É a premissa mais perigosa. Se ela for falsa, o cronograma deixa de importar.

## Por que isso importa

Projeto corporativo chega com nome de solução: “portal do fornecedor”, “aplicativo do associado”, “automação com IA”. Por trás do nome há premissas de adoção, de dado, de operação e de regra. O cronograma trata essas premissas como fato. O tech manager que aplica o método separa fato de hipótese nas primeiras duas páginas do projeto e testa o que pode matar o resto.

Sem esse corte, o time descobre a premissa falsa na homologação, quando o orçamento acabou e a demo já foi prometida.

## Um procedimento curto

### 1. Classifique o projeto

| Tipo | Como tratar |
| --- | --- |
| Execução de problema conhecido (migrar, cumprir norma com escopo claro, corrigir defeito) | Planeje e entregue. Experimente só detalhes de usabilidade ou de desempenho |
| Otimização de fluxo já validado | Teste A/B ou piloto pequeno, com métrica de guarda |
| Busca (problema, solução ou modelo incertos) | Ciclo Lean Startup antes de compromisso de escala |
| Mistura | Separe a fatia incerta da fatia obrigatória. Não use a obrigatória para justificar construir a incerta inteira |

Se você não consegue classificar, ainda não entendeu o projeto. Volte ao diagnóstico. Estratégia e discovery ajudam: [Visão e estratégia](../03-estrategia-de-produtos-digitais/visao-e-estrategia.md), [Product discovery e design](../03-estrategia-de-produtos-digitais/product-discovery-e-design.md).

### 2. Liste premissas e marque a que mata

Numa página:

- Quem faz o quê de diferente se isto der certo?
- Que dado, integração ou mudança de processo precisa existir?
- Quem opera a exceção?
- Por que a pessoa deixaria o jeito atual?
- O que a lei, o contrato ou a segurança não permitem testar?

Escolha uma premissa “mata o projeto”. As outras esperam. Testar tudo ao mesmo tempo não testa nada, porque o resultado não tem causa.

### 3. Desenhe o experimento

Ficha mínima:

- Hipótese no formato falsificável.
- Artefato (protótipo, concierge, wizard of Oz, piloto, spike).
- Quem participa, quantos, por quanto tempo.
- Métrica, limiar, janela.
- O que é ética e legalmente aceitável neste teste.
- Custo máximo, inclusive horas.
- Decisão se passar, se falhar, se ficar inconclusivo.

Inconclusivo precisa de regra: estender uma vez, mudar o instrumento, ou parar. Sem isso o piloto vira produto permanente por fadiga.

### 4. Proteja o artefato

Combine, por escrito, se o artefato é descartável. Spike que “já está pronto” entra em produção sem observabilidade, sem suporte e sem critério de fim. Se houver qualquer chance de uso real contínuo, a definição de pronto do experimento inclui o mínimo de operação: como desligar, quem atende, que dado fica armazenado, como avisar o participante.

### 5. Rode e decida em fórum visível

O resultado volta para quem pode mudar escopo, não só para o squad. A decisão é perseverar (próxima premissa ou escala contida), ajustar (mesma estratégia, outra solução) ou pivotar (muda a estratégia). Adiar a decisão é a quarta opção, e deve ser explícita, com data.

### 6. Reescreva o plano

O plano do projeto passa a descrever o que foi aprendido e a próxima aposta, não o escopo original com uma nota de rodapé. Se a organização exige cronograma longo, encurte o horizonte comprometido e deixe o resto como intenção. Compromisso longo em busca é ficção contábil.

## Exemplos de experimento antes do sistema

**Adoção.** Antes do portal do fornecedor, rode o processo novo com dez fornecedores por e-mail assistido durante duas semanas. Se eles não completam nem com ajuda humana, o portal não era o obstáculo.

**Dado.** Antes do modelo que classifica documentos, amostre a qualidade real do arquivo que chega. Se a maior parte é ilegível, o projeto é de captura, não de modelo.

**Operação.** Antes de prometer aprovação automática, meça quantas exceções uma pessoa resolve por hora e qual erro é inaceitável. O limiar de automação sai desse número, não do slide.

**Valor.** Antes do aplicativo, ofereça o serviço por um canal já usado e veja recorrência. Canal errado também se descobre aí, mais barato do que no lançamento.

## Onde o método não deve mandar

- Incidente e correção de segurança: restaure e previna. Não “experimente” a continuidade do serviço essencial.
- Obrigação legal de escopo definido: entregue o que a norma pede; experimente apenas o como, se houver folga real.
- Risco de dano a pessoa, dado sensível ou dinheiro sem controle: o teste precisa de limite de exposição, consentimento quando couber e desligamento. Se isso não estiver desenhado, o experimento não começa.
- Mudança cuja premissa já tem evidência forte de comportamento: pare de pesquisar para adiar decisão. Há um momento em que mais um piloto é medo.

Lean Startup não é licença para improviso em produção crítica. Lote pequeno continua válido; lote pequeno sem rede de segurança, não.

## Como conversar com o sponsor

Leve opção, não teoria:

“Podemos comprometer o ano inteiro no portal, ao custo X, com a premissa de que o fornecedor vai abandonar o e-mail. Ou gastamos três semanas e o custo Y para observar dez fornecedores no processo novo. Se eles não mudarem nem assistidos, evitamos X. Se mudarem, o portal entra com escopo menor, baseado no que travou.”

Sponsor entende custo evitado. Entende mal a palavra pivot na primeira reunião. Use-a quando a evidência já estiver na mesa.

## Armadilhas

- Experimento que não pode falhar porque o comunicado de imprensa tem data.
- Piloto com usuários cativos e meta de “satisfação”, sem alternativa verdadeira.
- Vários testes em paralelo mudando as mesmas pessoas, sem saber o que causou o efeito.
- Time de projeto medido só por marco de escopo, portanto punido por matar hipótese.
- Consultoria que entrega canvas e não acompanha a decisão.
- Chamar de Lean a ausência de especificação. Falta de cuidado não é lote pequeno.

## Checklist

- [ ] O projeto está classificado como execução, otimização, busca ou mistura.
- [ ] A premissa que mata está escrita sozinha.
- [ ] A ficha do experimento tem limiar, custo máximo e regra para inconclusivo.
- [ ] Está combinado se o artefato é descartável e como se desliga.
- [ ] Risco a pessoa, dado e dinheiro está limitado antes de ligar o teste.
- [ ] Há fórum com poder de cortar escopo quando o resultado chegar.
- [ ] O plano foi reescrito a partir da evidência, não só “atualizado”.

## Para ir além

- Eric Ries — *The Lean Startup*, capítulos de experimento e de contabilidade da inovação.
- Ash Maurya — *Running Lean*.
- Alberto Savoia — pretotipagem: testar a premissa antes do protótipo elaborado.
- Rob Fitzpatrick — *The Mom Test*, para entrevista que não pesca elogio.
