# Mindset, métodos e ferramentas

Parte do manual [IT Creative Strategy](./README.md).

Mindset criativo em TI é a disposição de separar problema de solução o bastante para examinar os dois. Método é a sequência que impede essa disposição de virar conversa infinita. Ferramenta é o artefato que torna o raciocínio visível para quem não estava na sala.

Os três andam juntos. Mindset sem método vira opinião sofisticada. Método sem ferramenta vira reunião que ninguém consegue retomar. Ferramenta sem mindset vira template preenchido para cumprir rito.

## Por que isso importa

Times de tecnologia são treinados a convergir: estimar, quebrar, entregar. Isso é virtude na construção e limitação na formulação. Estratégia criativa pede um intervalo explícito de divergência — gerar e explorar — seguido de convergência com critério. Sem o intervalo, a primeira solução plausível, em geral a do stakeholder mais sênior, ocupa o trimestre.

## Mindset

Quatro hábitos distinguem um time que explora de um time que decora demanda.

**Problema antes de artefato.** “App”, “portal”, “dashboard” e “copiloto” são soluções. O problema soa como comportamento ou obstáculo: “o analista não consegue reconciliar o pagamento no mesmo dia”, “a pessoa desiste no terceiro documento”. Force a frase de problema antes de aceitar o artefato.

**Mais de uma opção.** Enquanto houver uma ideia só, não há escolha; há trajetória. Peça sempre um segundo desenho, mesmo que o segundo seja “não construir e ajustar o processo atual”. A opção de não construir disciplina as outras.

**Evidência acima de preferência.** Preferência do sponsor, do designer e do tech manager contam como hipótese. Evidência é comportamento observado, dado de operação, restrição regulatória, limite técnico medido. Marque de qual tipo é cada afirmação na mesa.

**Restrição como material.** Prazo, legado, LGPD, plantão, margem e acessibilidade não são inimigos da criatividade. São o material com que a solução precisa funcionar. Escondê-los no início produz ideia que morre na viabilidade.

**Confiança criativa do time técnico.** Engenharia e operações têm repertório que workshop de negócio não tem: o que já quebrou, o que custa caro, o que dá para simular. Traga esse repertório na divergência, não só na estimativa final. Quem só entra para dizer “não dá” aprende a ser o departamento do não.

## Métodos

### Duplo diamante

O Design Council descreve dois diamantes: descobrir e definir o problema; desenvolver e entregar a solução. Cada diamante abre (diverge) e fecha (converge).

```text
Problema                          Solução
descobrir → definir               desenvolver → entregar
   \        /                        \          /
    divergir                         divergir
    e fechar                         e fechar
```

O tech manager usa o desenho para impedir um atalho frequente: o primeiro diamante é pulado porque “o problema já está claro”. Pergunte o que foi descoberto e o que foi deixado de fora na definição. Se ninguém souber, o time ainda está no início, mesmo com cronograma de entrega.

### Pensamento divergente e convergente

Divergir tem regra: quantidade antes de crítica, construir sobre a ideia do outro, registrar sem editar. Convergir tem outra regra: critério explícito. Critério típico em TI: valor para quem usa, viabilidade técnica, viabilidade operacional, risco regulatório, custo de manter, alinhamento à estratégia.

Misturar as regras na mesma hora mata as duas. Ou ninguém critica e a sessão não fecha, ou todo mundo critica cedo e só sobrevivem as ideias já familiares.

### Enquadramento

Antes de idear, escreva:

- Para quem é, nesta versão?
- Que situação dispara a necessidade?
- O que a pessoa tenta fazer?
- O que acontece se não fizermos nada?
- Que restrição não podemos violar?

Um bom enquadramento cabe em meia página. Se cabe só em apresentação de vinte slides, ainda não fechou.

## Ferramentas

Use poucas, e até o fim. Ferramenta abandonada no meio vira decoração.

| Ferramenta | Serve para | Falha quando |
| --- | --- | --- |
| Mapa de jornada | Ver a experiência ao longo do tempo, não uma tela isolada | Inventada na sala, sem pesquisa nem dado de operação |
| Blueprint de serviço | Ligar o que a pessoa vê ao backstage e aos processos de apoio | Só desenha o frontstage |
| How Might We | Transformar achado em pergunta que abre solução | A pergunta já contém a solução preferida |
| Árvore de oportunidade e solução | Ligar resultado desejado a oportunidades e a apostas | Vira organograma de features |
| Mapa de premissas | Listar o que precisaria ser verdade e o que é mais arriscado | Tudo marcado como “crítico” e nada testado |
| Protótipo | Aprender com algo mais barato que o sistema pronto | Tratado como especificação congelada |
| Persona | Lembrar diferença entre públicos | Ficção sem pesquisa; substitui falar com gente |

Persona merece cautela extra. Um cartaz com nome e idade não é evidência. Se não houver pesquisa recente por trás, prefira um segmento descrito por comportamento (“pessoa que conclui o cadastro no celular, à noite, sem guardar documento”) a um personagem inventado.

### How Might We bem formado

Achado: “metade das solicitações volta porque o anexo está ilegível”.

Fraco: “Como podemos fazer um app de upload melhor?” (já escolheu a solução).

Melhor: “Como podemos ajudar a pessoa a enviar um documento aceitável na primeira tentativa, no celular, sem criar uma central de correção manual?”

A segunda frase deixa espaço para instrução melhor, captura guiada, checagem automática ou mudança de política de anexo.

## Como instalar isso no time sem virar programa

Não lance “a transformação do mindset”. Instale três hábitos no trabalho que já existe:

1. Nenhum épico entra em compromisso de trimestre sem frase de problema, público e premissa mais arriscada.
2. Toda discovery de duas semanas termina com decisão registrada: seguir, reduzir, matar ou pesquisar de novo — e com o que foi aprendido.
3. Engenharia e operação estão nas sessões de enquadramento, não só na estimativa.

Uma hora por semana de revisão desses artefatos vale mais que um off-site anual de criatividade.

## Armadilhas

- Colecionar canvas. Se o artefato não muda uma decisão, pare de preenchê-lo.
- Divergência sem dono da convergência. Alguém precisa fechar.
- Tratar ferramenta como fase de projeto que “já passou”. Jornada e premissa se atualizam quando o uso real surpreende.
- Chamar de criativo o que é só novidade visual.
- Excluir suporte, operações e segurança do enquadramento porque “travam a ideação”. Eles revelam o serviço real.

## Checklist

- [ ] A iniciativa tem frase de problema separada da solução pedida.
- [ ] Existe mais de uma opção, incluindo não construir.
- [ ] Premissas estão listadas e a mais arriscada tem um teste.
- [ ] O método separou momento de divergir e momento de convergir.
- [ ] Engenharia e operação participaram do enquadramento.
- [ ] Os artefatos cabem numa revisão de uma hora e apontam para uma decisão.

## Para ir além

- Design Council — Double Diamond.
- Teresa Torres — *Continuous Discovery Habits* (árvore de oportunidade e solução, entrevistas).
- Jeff Gothelf e Josh Seiden — *Lean UX*.
- Stickdorn, Hormess, Lawrence, Schneider — *This Is Service Design Doing*.
