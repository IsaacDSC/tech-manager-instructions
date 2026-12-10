# Relatos e aprendizados

Os outros manuais dizem o que fazer. Esta pasta guarda como foi fazer: casos reais de quem liderou times de tecnologia, com o erro, o ponto de virada e o que mudou na prática depois.

Cada caso é anonimizado e escrito de forma estruturada. Quando ele nasceu de uma publicação pública, como um post ou um artigo, o link fica como referência no topo. O texto daqui não reproduz a publicação: extrai o caso e o que dá para aplicar.

Um caso não é regra. Ele tem contexto, viés e data. O valor está em reconhecer o padrão antes de repetir o mesmo erro, e em ligar a história ao capítulo do manual que explica o mecanismo por trás dela.

## Como ler

1. Leia o caso inteiro antes do aprendizado. O contexto importa mais que a conclusão.
2. Procure o sinal que apareceu tarde demais na história. Pergunte se ele já está aparecendo no seu time.
3. Use as perguntas de reflexão em uma 1:1 consigo mesmo, com seu gestor ou com um par.
4. Siga as conexões para o manual quando quiser entender por que aquilo acontece.

## Como escrever um caso

Cada caso é um arquivo `.md` nesta pasta, com nome curto em kebab-case. Depois de criar o arquivo, adicione o link na seção [Casos](#casos) abaixo; a ordem da lista é a ordem da barra lateral.

```markdown
# Título que nomeia o aprendizado, não o evento

Parte de [Relatos e aprendizados](./README.md).

> **Contexto.** Papel, momento da carreira, tamanho do time. Uma ou duas linhas.
>
> **Referência.** Link da publicação original, se houver.

## O caso

### Situação
Onde a pessoa estava e o que estava em jogo.

### Comportamento
O que ela fazia, em itens observáveis.

### Efeitos
O que isso causou no time, no fluxo e na confiança.

### Ponto de virada
O fato ou a conversa que mudou a leitura.

### Desfecho
O que mudou na prática depois.

## O que o caso ensina
O mecanismo por trás do que aconteceu, em poucos parágrafos.

## Sinais de que está acontecendo com você
- Comportamentos observáveis, não sentimentos vagos.

## O que fazer
Práticas concretas, de preferência com prazo (primeira semana, primeiros 90 dias).

## Perguntas para reflexão
- Perguntas que a pessoa leitora consiga responder sobre o próprio contexto.

## Conexões
- Links para os capítulos do manual que explicam o tema.
```

Cuidados ao escrever:

- **Anonimize.** Sem nomes de pessoas, times ou empresas. Troque detalhes que permitam identificar alguém. O link de referência é a única ligação com a origem.
- **Escreva em terceira pessoa.** “O líder”, “um liderado direto”, “o time”. O caso precisa servir para quem lê, não contar a história de quem viveu.
- **Separe fato de interpretação.** “O liderado disse X” é fato. “O liderado estava inseguro” é leitura; marque como tal.
- **Date o caso.** Um aprendizado de anos atrás pode ter sido revisto desde então. Se foi, registre.

## Casos

- [O dia em que o PR do líder deixou de importar](./o-dia-em-que-o-pr-do-lider-deixou-de-importar.md): a transição de engenheiro para engineering manager e o custo de continuar codando.

## Conexões

- O mecanismo de quase todo caso desta pasta está em [O Líder de Times de Tecnologia](../01-o-lider-de-times-de-tecnologia/README.md).
