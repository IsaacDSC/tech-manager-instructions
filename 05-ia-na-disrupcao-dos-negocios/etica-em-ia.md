# Discussões sobre ética em IA

Parte do manual [IA na Disrupção dos Negócios](./README.md).

Ética em IA, para quem lidera tecnologia, não é um código de princípios na parede. É o conjunto de decisões sobre o que o sistema pode fazer com alguém, quem responde quando erra, como a pessoa contesta e qual dano a organização aceita não correr. Princípio sem efeito no desenho é comunicação. Desenho sem princípio é como o dano entra em produção.

Este capítulo não fecha os debates filosóficos. Eles continuam: quanto de autonomia delegar a um sistema, o que é justo entre grupos, se explicar um modelo opaco é sempre possível, quem é dono do valor gerado com trabalho e dado alheios. O que o tech manager precisa é transformar o debate em gate de projeto.

Nada aqui substitui jurídico, compliance ou o encarregado de proteção de dados. Substitui o hábito de chamá-los só na véspera.

## Por que isso importa

Sistema de IA erra em escala e com aparência de neutralidade. Uma pessoa tendenciosa atende dezenas de casos; um modelo enviesado aplica o mesmo viés em todos, rápido, e a interface ainda soa segura. Quem é prejudicado muitas vezes não vê o critério e não sabe que houve uma decisão automatizada.

Há também dano sem “erro” técnico: o sistema faz o que foi pedido, e o pedido é automatizar vigilância excessiva, reduzir ofício até a pessoa não saber mais decidir, ou empurrar conteúdo que prende atenção e prejudica. Performance alta não absolve o enquadramento.

Em empresa regulada, em saúde, crédito, educação, emprego e serviço público, essa conversa já é dever. Em qualquer empresa, ela é risco de confiança. Cliente e empregado perdoam limitação anunciada melhor do que competência fingida.

## Quatro perguntas que organizam o resto

1. **Quem é afetado**, incluindo quem não é usuário e quem não pode recusar.
2. **Qual decisão** o sistema toma, recomenda ou prepara, e qual consequência ela tem no mundo.
3. **Qual erro é intolerável**, mesmo que raro.
4. **Quem responde**, com nome de papel: operação, produto, tecnologia, a organização perante o afetado.

Se a iniciativa não responde essas quatro, ela não está pronta para ética aplicada nem para produção.

## Temas que aparecem de verdade

### Viés e justiça

Modelo aprende com histórico. Histórico pode conter exclusão. O sistema então reproduz a exclusão com eficiência e, se ninguém medir por grupo, o painel geral parece ótimo.

Peça, quando a decisão afeta pessoas, erro e taxa de falso positivo e falso negativo por grupo relevante ao caso (e só os grupos que faz sentido e que a lei permite tratar dessa forma — medir também é tratamento de dado). Combine antes qual disparidade é inaceitável. “Vamos monitorando” sem limiar é adiamento.

Justiça não é um número único. Às vezes igualar taxa de erro piora outro critério. O papel do gestor é explicitar o critério escolhido e quem pagou o preço, não fingir que existe otimização neutra.

### Transparência e explicação

A pessoa afetada precisa saber, em linguagem comum: que um sistema automatizado participou, qual a finalidade, e como contestar. Isso importa mais do que um gráfico de explicabilidade que só o cientista de dados lê.

Explicação técnica (por que o modelo deu este escore) é desejável quando existe e honesta quando é limitada. Modelo generativo não oferece, hoje, uma razão auditável no sentido clássico. Não prometa “explicabilidade total” em contrato ou em interface se o que você tem é uma justificativa fluente — que pode ser mais uma geração de texto.

### Prestação de contas

Alguém na organização responde pelo comportamento do sistema, mesmo que um fornecedor tenha construído o modelo. Terceirizar o modelo não terceiriza o dever com o cliente, o paciente, o candidato ou o empregado.

Na prática: dono do caso, trilha de decisão (entrada relevante, saída, versão do sistema, se houve revisão humana), canal de recurso com prazo, e autoridade para desligar.

### Supervisão humana

Humano no circuito só conta se a pessoa tem tempo, contexto, competência e permissão para dizer não. Clicar “aprovar” o dia inteiro, sob meta de velocidade, é decoração. Desenhe a supervisão nos casos em que o erro é intolerável ou incerto, e automatize só o trecho em que a avaliação mostra segurança.

Cuidado com o efeito inverso: a pessoa deixa de exercer o ofício porque o sistema parece sempre certo (complacência). Métrica de aceitação cega é sinal ético, não só de produto. Se ninguém discorda nunca, a supervisão acabou.

### Verdade e engano

Interface não deve parecer humana quando é sistema, se esse equívoco muda a decisão da pessoa. Deepfake, voz clonada e texto que imita profissional específico pedem um padrão alto: consentimento, identificação e proibição de uso enganoso. Se o caso de negócio só funciona se a pessoa for enganada, o caso não deveria existir.

Alucinação em contexto de fato (dose, cláusula, saldo, diagnóstico, orientação jurídica) exige fonte verificável ou revisão de quem assina. Geração sem fonte, apresentada como fato, é escolha ética, não detalhe de prompt.

### Trabalho

Automatizar parte do ofício muda carreira, avaliação e dignidade do trabalho. Há ganho real quando a tarefa penosa diminui e a pessoa fica com o julgamento. Há dano quando a pessoa vira corretora de máquina, no mesmo ritmo, sem poder de contestação, e é cobrada pelos erros do sistema.

Converse isso cedo com quem executa a tarefa. Eles sabem onde o erro mora. Empurrar a ferramenta e medir só velocidade é como tratar gente como gargalo.

### Finalidade e expansão silenciosa

Um sistema aceito para triagem de documento não deve, no mês seguinte, ranquear pessoas para promoção porque “o modelo já está pronto”. Finalidade nova é decisão nova, com ética e base legal novas. Reaproveitamento é o caminho mais comum do abuso interno, e muitas vezes sem vilão: só conveniência.

## Um gate simples antes de construir

Use isto numa página, anexo ao caso de uso:

- Finalidade e não finalidades.
- Afetados e se podem recusar ou contestar.
- Decisão automatizada, assistida ou só rascunho.
- Erro intolerável e o que o sistema faz nesse caso (recusa, fila humana, não responde).
- Avaliação prevista, incluindo grupos quando couber.
- Trilha e versão.
- Dono e canal de recurso.
- Data de reavaliar ou desligar.

Se a página for constrangedora de escrever, o caso está pedindo redução de autonomia, não um texto mais bonito.

## Discussões que o time deveria ter sem esperar o escândalo

- Preferimos não atender a deixar o modelo chutar?
- Qual disparidade de erro derruba o release?
- A meta de tempo empurra o operador a aceitar tudo?
- Estamos identificáveis como organização quando o sistema fala?
- Este uso sobrevive a uma reportagem fiel do que ele faz?

A última pergunta é um teste cultural útil. Se a descrição honesta envergonha, o desenho precisa mudar antes da reportagem.

## Armadilhas

- Princípios genéricos (“ser responsável”) sem gate no fluxo de entrega.
- Revisão humana impossível na prática, contada como controle.
- Explicação generativa vendida como motivo real da decisão.
- Medir só acurácia média.
- Expandir finalidade por reaproveitamento de modelo.
- Tratar ética como freio do jurídico, em vez de qualidade do sistema. Várias decisões éticas também evitam incidente e retrabalho.

## Checklist

- [ ] As quatro perguntas (afetados, decisão, erro intolerável, responsável) têm resposta escrita.
- [ ] Finalidade e não finalidades estão explícitas.
- [ ] Supervisão humana, onde existe, tem tempo, contexto e direito de recusar.
- [ ] Há canal de contestação para quem sofre a consequência.
- [ ] Avaliação cobre o erro que importa, não só o caso médio.
- [ ] A interface não induz a achar que há um humano ou uma certeza que não existe.
- [ ] Nova finalidade exige novo gate, mesmo com o mesmo modelo.

## Para ir além

- Princípios de IA da OCDE, como vocabulário comum entre países e empresas.
- NIST AI Risk Management Framework, como mapa de risco (governar, mapear, medir, gerir), útil mesmo fora dos Estados Unidos.
- Regulamentação aplicável ao seu setor; na União Europeia, o AI Act classifica usos por risco — se você atende esse mercado, trate como requisito, não como leitura opcional.
- [Privacidade e implicações sociais](./privacidade-e-implicacoes-sociais.md), porque vários deveres éticos são também deveres legais de proteção de dados.
