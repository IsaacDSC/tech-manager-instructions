# CX / UX

Parte do manual [IT Creative Strategy](./README.md).

CX é a experiência da relação com a organização ao longo do tempo: expectativa criada pela marca e pelo contrato, contato no suporte, cobrança, confiabilidade, o jeito como um erro é reparado. UX é a experiência de uso num ponto de contato — em geral o produto digital — quando a pessoa tenta realizar uma tarefa. UI é a interface concreta: componentes, texto, layout, estados.

Os três se afetam e não se substituem. Uma interface excelente não salva um serviço que perde documento. Uma pesquisa de satisfação alta no aplicativo pode coexistir com uma relação que o cliente quer encerrar por causa da cobrança. O tech manager que só olha a tela administra UX de vitrine.

## Por que isso importa

Experiência é onde a estratégia encontra a pessoa. Decisões técnicas aparecem para ela como lentidão, erro sem explicação, pedido de dado repetido, acessibilidade inexistente ou uma tarefa que só fecha no desktop. Decisões de serviço aparecem como transferência de canal, promessa que o sistema não cumpre e suporte que não vê o que o cliente já fez.

Quem lidera tecnologia influencia os dois lados: o comportamento do software e a capacidade do backstage que o software pressupõe. Por isso CX e UX são pauta de gestão, não um parecer estético no fim do sprint.

## Como separar para conseguir agir

| | CX | UX | UI |
| --- | --- | --- | --- |
| Pergunta | Como é ser cliente desta organização neste ciclo de vida? | A pessoa consegue concluir esta tarefa neste canal? | A tela é clara, consistente, acessível, com estados completos? |
| Evidência típica | Reclamações, churn, motivo de contato, tempo de reparo, pesquisa de relação | Sucesso da tarefa, tempo, erro, abandono do fluxo, teste de usabilidade | Revisão de interface, design system, auditoria de acessibilidade |
| Dono frequente | Organização, com produto e operações no centro | Produto, design e engenharia | Design e engenharia de front |

Quando um indicador de CX piora, não comece redesenhando botão. Pergunte em que momento da relação a experiência quebra. Quando um fluxo tem abandono, aí sim o exame de UX e UI rende.

## Trabalho a ser feito

*Jobs to Be Done*, associado a Clayton Christensen e ao desenvolvimento posterior de Bob Moesta e outros, lembra que a pessoa “contrata” um produto para progredir numa situação. O job não é “usar o aplicativo”. É “provar a renda a tempo de fechar o contrato” ou “saber se o pedido vai chegar antes da reunião”.

Uma frase de job útil:

“Quando \[situação\], quero \[progresso\], para \[resultado desejado\], sem \[obstáculo que hoje me derruba\].”

Essa frase alinha CX e UX: a relação inteira precisa permitir o progresso, e o ponto de contato precisa ser praticável na situação real (celular, pressa, pouca conectividade, acessibilidade).

## O que exigir de pesquisa

O tech manager não precisa moderar todo teste. Precisa recusar decisão grande baseada em pesquisa de fachada.

- Fale com quem usa ou com quem desiste, não só com a área solicitante.
- Prefira tarefa observada a opinião declarada. “Eu usaria” prediz pouco.
- Pergunte pela última vez que a situação aconteceu.
- Separe bug, usabilidade e proposta de valor. São consertos diferentes.
- Registre citação e comportamento, não só a conclusão do pesquisador.
- Diga o limite da amostra. Cinco testes de usabilidade encontram problemas graves de fluxo; não estimam participação de mercado.

Pesquisa contínua leve (toda semana alguma conversa ou sessão) supera a pesquisa monumental anual que chega depois da decisão.

## Métricas sem autoengano

| Sinal | O que sugere | Cuidado |
| --- | --- | --- |
| Sucesso da tarefa | A pessoa conclui sem ajuda | Defina “concluir” antes |
| Tempo na tarefa | Fricção | Rápido demais também pode ser erro; compare com qualidade |
| Taxa de erro e abandono | Onde o fluxo quebra | Veja o passo, não só o funil total |
| Contato ao suporte por tarefa | O produto está empurrando exceção para gente | Pode cair porque o suporte ficou inacessível |
| CES (esforço) | Quão difícil foi resolver | Útil em serviço; depende de como se pergunta |
| CSAT | Satisfação com um contato | Não mede a relação inteira |
| NPS | Intenção de recomendar | Não explica causa; não use como meta de sprint |
| Retenção e recorrência | Valor percebido ao longo do tempo | Pode refletir contrato ou falta de alternativa, não encanto |

NPS merece frieza. É um número de relação, atrasado, influenciado por pesquisa mal aplicada. Serve como conversa executiva se vier acompanhado de motivo e de comportamento. Como meta de time de tecnologia, empurra campanha de pesquisa e não melhora o serviço.

Escolha uma métrica de experiência ligada ao job (exemplo: percentual de cadastros concluídos sem chamado) e uma métrica de guarda (qualidade, reclamação, acessibilidade). Otimizar só a primeira convida atalho sujo.

## Acessibilidade, conteúdo e estados

UX incompleta é dívida, não detalhe:

- Teclado, leitor de tela, contraste, rótulo. Em muitos contextos isso também é obrigação legal e de compra enterprise.
- Texto que diz o que fazer quando falha, não só “erro inesperado”.
- Estados vazios, lentos, parciais e sem permissão. A maior parte do uso real não é o estado feliz da demonstração.
- Linguagem do domínio da pessoa, não do banco de dados.

O tech manager coloca isso na definição de pronto. O que não está na definição de pronto vira pedido emocional no fim do projeto.

## Como conduzir uma revisão

Num design review, faça poucas perguntas e exija resposta específica:

1. Qual job e qual situação esta tela serve?
2. O que observamos pessoas reais fazendo?
3. Qual passo do blueprint está por trás deste botão?
4. O que acontece no erro, na espera e na retomada?
5. Uma pessoa com leitor de tela ou só com teclado conclui?
6. Qual métrica deve mover, e qual não podemos piorar?

Se a resposta da 2 ou da 3 for “ainda não vimos”, a decisão de construir em larga escala está adiantada. Protótipo e teste continuam baratos. Reescrita em produção não.

## Armadilhas

- Redesenhar UI para resolver problema de política ou de backstage.
- Tratar CX como campanha de comunicação por cima de um produto ruim.
- Persona fictícia no lugar de segmento observado.
- Meta de NPS para squad.
- Pesquisa usada só para confirmar a ideia já vendida.
- Acessibilidade adiada para “a fase 2”, que não chega.

## Checklist

- [ ] Está claro se o problema é de relação (CX), de tarefa (UX) ou de interface (UI).
- [ ] Há um job descrito com situação real.
- [ ] Evidência inclui comportamento observado ou dado de uso, não só opinião.
- [ ] A métrica escolhida liga ao job e tem uma métrica de guarda.
- [ ] Erro, vazio, espera e acessibilidade estão na definição de pronto.
- [ ] O backstage do fluxo revisado tem dono e capacidade.

## Para ir além

- Don Norman — *The Design of Everyday Things*.
- Steve Krug — *Don't Make Me Think*.
- Clayton Christensen et al. — Jobs to Be Done.
- Nielsen Norman Group — métodos de usabilidade e a diferença entre métricas de UX.
- WCAG — critério de acessibilidade web, como referência prática.
