# Introdução à IA

Parte do manual [IA na Disrupção dos Negócios](./README.md).

Inteligência artificial, no sentido que importa para gestão, é um conjunto de técnicas que permitem a um sistema realizar tarefas que, até pouco tempo, dependiam de julgamento humano: reconhecer padrão, prever, classificar, traduzir, resumir, conversar, propor uma ação. Não é uma mente, não é um funcionário e não é uma garantia de acerto. É software estatístico, em geral treinado em dados, com erro característico que precisa de dono.

Este capítulo é literacia de decisão. Ele não ensina a treinar modelo. Ensina a não se perder na reunião em que alguém pede “para colocar IA” no produto.

## Por que isso importa

Sem vocabulário mínimo, o tech manager terceiriza o julgamento para o fornecedor ou para a pessoa mais confiante da sala. Os dois têm incentivo. O fornecedor vende capacidade. A pessoa confiante pode estar certa no detalhe e errada no enquadramento. Literacia não torna você cientista de dados. Permite perguntar: o que entra, o que sai, como medimos, onde falha, quem responde.

Também protege o time de dois desperdícios: usar modelo caro onde uma regra resolve, e escrever regra frágil onde o padrão é ruidoso demais e um modelo simples, bem avaliado, resolveria.

## Três famílias que já resolvem a conversa

### Regras e automação clássica

Fluxo explícito: se isto, então aquilo. Auditável, previsível, ótimo quando a política é estável e conhecida. Ruim quando a exceção é o caso comum ou quando ninguém consegue escrever a regra.

IA não aposenta regra. Muitos sistemas bons são regra no que é normativo (limite, alçada, direito) e modelo no que é percepção (classificar documento, ordenar fila, sugerir texto).

### Aprendizado de máquina clássico

O sistema aprende um padrão a partir de exemplos: prever inadimplência, estimar tempo, classificar chamado, detectar anomalia. Alguém define o objetivo, as variáveis e a métrica de erro. O resultado é tão bom quanto o dado, o recorte e a pergunta.

Perguntas de gestor: de quando são os exemplos? Eles representam quem será atendido amanhã? O modelo erra mais para algum grupo? A métrica de treino é a métrica que o negócio sente?

### Modelos generativos

Modelos de linguagem e de imagem estimam o próximo pedaço de uma resposta a partir de um prompt e de um contexto. Produzem texto, código, imagem, resumo, classificação simples. São fortes em linguagem e fracos em garantia de verdade. Eles podem afirmar fato falso com fluência. Isso tem nome operacional: alucinação. Trate como comportamento esperado a ser contido, não como defeito raro de um fornecedor azarado.

Generativo não “sabe” a política da sua empresa, salvo o que estiver no contexto, no ajuste ou na ferramenta que você ligou. Se a resposta precisa ser verdadeira em relação a um acervo interno, desenhe essa recuperação de propósito. Não espere que o modelo memorize o seu regulamento.

### Agentes

Agente, no uso atual, é um sistema que usa um modelo para planejar e chamar ferramentas (busca, API, base, navegador) em mais de um passo, às vezes agindo sozinho. A promessa é executar um fluxo. O risco novo é ação: o erro deixa de ser uma frase ruim e passa a ser um e-mail enviado, um registro alterado, um pedido feito.

Enquanto a avaliação não for forte, limite o agente a propor ação e peça confirmação humana no que for irreversível ou externo. Autonomia é uma decisão de risco, não um estágio natural de maturidade do piloto.

## Palavras que a reunião usa, com sentido

| Termo | Sentido prático |
| --- | --- |
| Modelo | O componente treinado que produz a saída |
| Treino | Ajuste do modelo a partir de dados, caro e lento em relação ao uso |
| Inferência | O uso do modelo já treinado para responder um caso |
| Prompt | A instrução e o contexto enviados num modelo generativo |
| Janela de contexto | Quanto cabe junto naquela chamada; o que fica de fora o modelo não “vê” |
| RAG | Buscar trechos relevantes no seu acervo e colocá-los no contexto, para a resposta se apoiar neles |
| Fine-tuning | Ajuste adicional do modelo com dados seus; nem sempre necessário, e não resolve dado desatualizado sozinho |
| Avaliação (eval) | Conjunto de casos e critérios para saber se o sistema continua bom |
| Embeddings | Representação numérica de texto ou imagem para busca por similaridade |
| Feature / variável | O que o modelo clássico recebe como entrada |
| Viés | Erro sistemático que prejudica um grupo ou distorce uma decisão |
| Fallback | O que acontece quando o modelo falha, estoura custo ou fica inseguro: regra, fila humana, recusa |

Se alguém na sala não consegue explicar o termo que está defendendo, a decisão ainda não está pronta.

## O que a IA faz bem o bastante para valer conversa

- Classificar e extrair de texto que um humano revisa por amostragem.
- Resumir material interno para quem já tem critério de conferir.
- Apoiar rascunho (resposta, código, documentação) com revisão de quem assina.
- Prever fila, demanda ou risco como insumo de uma decisão, não como a decisão automática.
- Buscar em acervo grande com recuperação desenhada e fonte visível.

## Onde a literacia manda ir devagar

- Decisão que altera direito, crédito, emprego, saúde ou acesso, sem recurso humano.
- Qualquer fluxo em que alucinação gere ato irreversível.
- Dado pessoal jogado em ferramenta pública de prompt.
- Promessa de autonomia plena (“o agente resolve o cliente”) sem avaliação de dano e sem trilha de auditoria.
- Substituição de profissional regulado por geração de texto.

## Um modelo mental para o erro

Pense em duas falhas diferentes:

- **Erro de desempenho.** O sistema erra mais do que o limiar no caso médio. Melhora com dado, avaliação, escopo menor ou desligamento.
- **Erro de enquadramento.** O sistema faz a coisa errada com competência: otimiza um proxy (tempo de atendimento) e piora o que importa (resolução correta), ou automatiza um preconceito que já estava no histórico.

Mais modelo não conserta erro de enquadramento. Conversa de produto e de ética conserta, ou cancela o caso.

## Como estudar isso sem virar pesquisador

Para o papel de tech manager, aprofunde até conseguir fazer cinco coisas:

1. Explicar a um stakeholder a diferença entre regra, modelo clássico, generativo e agente, com um exemplo da sua empresa.
2. Ler uma avaliação: tamanho do conjunto, métrica, onde erra, o que não foi testado.
3. Perguntar que dado saiu da empresa e sob qual contrato.
4. Desenhar fallback e humano no loop para um fluxo.
5. Estimar custo de inferência por volume real, não por demo.

O restante pode morar no time técnico, desde que esse time tenha permissão para dizer “não este caso”.

## Armadilhas

- Falar de IA como se fosse uma única ferramenta, com um único risco.
- Acreditar que resposta fluente é resposta verificada.
- Tratar agente como chatbot com nome mais ambicioso, sem olhar para a ação que ele executa.
- Fine-tuning como primeiro reflexo, antes de ver se contexto e recuperação resolvem.
- Achar que literacia é opinião sobre o futuro da humanidade. Literacia é conseguir decidir este piloto.

## Checklist

- [ ] Sei dizer se o caso pede regra, modelo clássico, generativo ou agente.
- [ ] Está claro o que é entrada, saída e ação com efeito no mundo.
- [ ] Alucinação ou erro de classificação tem consequência desenhada, não surpresa.
- [ ] Existe definição mínima de avaliação, mesmo que o primeiro conjunto de casos seja pequeno.
- [ ] Custo de inferência foi estimado com volume realista.
- [ ] Alguém do time consegue explicar o sistema sem slide do fornecedor.

## Para ir além

- Russell e Norvig — *Artificial Intelligence: A Modern Approach*, como referência de mapa, não como lição de casa inteira.
- Material introdutório de avaliação de sistemas generativos de quem opera em produção (evals, não só prompt).
- Documentação do seu provedor sobre dado, retenção e treino com conteúdo do cliente — leia o contrato, não o post de lançamento.
