# Manuais do tech manager

Conjunto de manuais para quem lidera times de tecnologia: pessoas, estratégia criativa, produto digital, inovação enxuta e inteligência artificial.

Cada pasta é um tema. O `README.md` da pasta explica o tema por inteiro — a tese, como as partes se conectam e qual é o trabalho do tech manager. Os demais arquivos aprofundam um subtópico, com conceitos, aplicação no dia a dia, armadilhas e um checklist.

Estes textos são material de estudo e prática de gestão. Onde o assunto toca lei, ética ou dado pessoal, o manual orienta a conversa e a decisão. Ele não substitui assessoria jurídica.

## No navegador

Na raiz do repositório:

```bash
make start
```

O comando instala a dependência, sobe um servidor local e abre os manuais formatados. A barra lateral lista cada tema e os capítulos, na ordem do próprio manual. Links entre documentos continuam funcionando.

`OPEN=0 make start` sobe o servidor sem abrir o navegador. A porta padrão é 3000; `PORT=4000 make start` muda.

## Como ler

1. Comece pelo `README.md` do tema em que você está atuando agora.
2. Leia o subtópico que responde à decisão da semana, não a pasta inteira de uma vez.
3. Use o checklist do capítulo em uma reunião real: 1:1, review de discovery, planejamento de MVP ou gate de uma feature com IA.
4. Volte aos outros temas quando a decisão cruzar fronteiras. Produto sem liderança vira backlog. Inovação sem estratégia vira teatro. IA sem privacidade vira risco.

## Mapa

| Tema | O que responde |
| --- | --- |
| [O Líder de Times de Tecnologia](./01-o-lider-de-times-de-tecnologia/README.md) | Como liderar pessoas e o sistema de trabalho sem depender de carisma ou de controle |
| [IT Creative Strategy](./02-it-creative-strategy/README.md) | Como usar mindset e métodos de design para escolher problemas e desenhar serviços, não só executar demanda |
| [Estratégia de Produtos Digitais](./03-estrategia-de-produtos-digitais/README.md) | Como ligar visão, encaixe no mercado, discovery e o ritmo do time |
| [Lean Startup](./04-lean-startup/README.md) | Como aprender com experimentos, MVP e pivot sem confundir movimento com evidência |
| [IA na Disrupção dos Negócios](./05-ia-na-disrupcao-dos-negocios/README.md) | Como escolher usos de IA, discutir ética e tratar privacidade e impacto social antes de colocar em produção |
| [Relatos e aprendizados](./06-relatos-e-aprendizados/README.md) | Como foi, na prática, viver os erros e as viradas de chave que os manuais descrevem |

## Ordem sugerida para quem está começando no papel

1. Liderança e autogestão, porque o restante do sistema passa pelo seu julgamento e pela sua agenda.
2. Estratégia de produto, porque é o critério para dizer sim e não.
3. IT Creative Strategy e Lean Startup, porque são os métodos para descobrir o que vale construir.
4. IA, porque muda a oferta, o trabalho do time e o dever de cuidado com dados e pessoas.
