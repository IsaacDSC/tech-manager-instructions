# Intraempreendedorismo

Parte do manual [Lean Startup](./README.md).

Intraempreendedorismo é inovação feita por pessoas de dentro da organização, usando recursos da organização, com algum grau de autonomia e com responsabilidade por um resultado incerto. Não é sugestão no mural, nem hackathon sem segunda-feira, nem um laboratório isolado que apresenta teatro uma vez por semestre.

O Lean Startup é a disciplina de aprendizado. O intraempreendedorismo é o problema de fazer essa disciplina sobreviver a orçamento, marca, meta, auditoria, ciúme de área e ao fato de que a empresa já tem um negócio que não pode parar.

## Por que isso importa

Empresas estabelecidas têm vantagem real para inovar: cliente, dado, canal, confiança, caixa. Também têm anticorpos: prioridade do trimestre, medo de canibalizar a receita atual, processo desenhado para execução, e punição implícita a quem erra em público. Sem desenho, o intraempreendedor ou desiste ou vira herói exceção — e herói não é sistema.

O tech manager é muitas vezes o sponsor de fato, mesmo sem o título. Cede gente, segura pressão, exige hipótese e impede que o experimento vire gambiarra permanente em produção.

## O que o intraempreendedor precisa de verdade

Não é “cultura de erro”. É um conjunto chato e concreto:

1. **Problema ligado à estratégia.** Inovação órfã de diagnóstico vira hobby. O tema deveria caber numa ameaça ou oportunidade que a liderança já reconhece, mesmo que a solução ainda não.
2. **Sponsor com poder.** Alguém que consegue acesso a cliente ou unidade, desbloqueia dado e aguenta uma má notícia no comitê. Sponsor cerimonial não conta.
3. **Time pequeno e dedicado o bastante.** Uma tarde por semana não fecha ciclo de aprendizado. Pode explorar. Não sustenta busca. Seja honesto sobre qual dos dois está financiado.
4. **Horizonte e caixa medidos.** Financiamento por etapa, não por projeto anual fechado. A próxima etapa se libera com decisão baseada em evidência.
5. **Critério de morte escrito antes.** “Paramos se em 90 dias não houver X.” Sem isso, o fim chega por exaustão política e parece injustiça.
6. **Regra de convivência com o negócio principal.** O que pode tocar produção, o que fica em piloto, que marca pode ser usada, que dado é proibido.
7. **Caminho de volta.** Se a aposta morrer, as pessoas têm lugar. Se sobreviver, há dono de operação. Sem os dois caminhos, ou ninguém topa entrar, ou o piloto nunca escala porque “não é de ninguém”.

## Horizontes, sem misticismo

Uma conversa útil é separar o que se pede de cada aposta:

| Tipo | Incerteza | O que cobrar | O que não cobrar |
| --- | --- | --- | --- |
| Melhoria do negócio atual | Baixa | Eficiência, prazo, qualidade | Narrativa de disrupção |
| Extensão adjacente | Média | Adoção num segmento novo, sem quebrar o atual | Escala imediata de margem do core |
| Aposta que pode mudar o modelo | Alta | Aprendizado e opção de continuar | ROI do primeiro trimestre |

O erro clássico é financiar a terceira linha com a régua da primeira. A aposta perde sempre. O erro simétrico é chamar a primeira de intraempreendedorismo para fugir da meta.

Proteja capacidade. Se as mesmas pessoas operam incidente do core e a aposta incerta, o incidente ganha, e a aposta vira slide atrasado. Separe tempo de verdade ou não anuncie a aposta.

## Como conduzir o ciclo dentro de casa

Use o mesmo ciclo do manual, com atrito adicional explícito:

- **Acesso.** A primeira entrega do sponsor é uma lista de quem o time pode ouvir e qual dado pode ver, já com privacidade resolvida. Sem isso, a “descoberta” entrevista outros gerentes.
- **Marca.** Piloto não deve parecer promessa definitiva ao cliente. Diga que é experimento, qual o período, o que acontece no fim.
- **Arquitetura.** Prefira isolamento: ambiente, conta, fila ou feature flag com dono. Integração profunda no core antes da evidência de valor cria refém. Alguma integração pode ser a própria hipótese (“só funciona se estiver no fluxo atual”); aí o acoplamento é consciente e reversível.
- **Métrica de palco.** Evite demo day como substituto de evidência. Uma demonstração pode existir, desde que a tabela de hipóteses seja o centro, inclusive a linha que falhou.
- **Decisão.** Quem pode matar, escalar ou pivotar está nomeado, com data. Comitê que só “toma ciência” devolve a decisão ao limbo.

## Relação com o resto da tecnologia

Intraempreendedorismo que contorna segurança, privacidade, suporte e arquitetura “para ir rápido” cria dois danos: risco real e uma guerra cultural em que o core passa a vetar toda ideia. O caminho adulto é um corredor leve, não a ausência de corredor.

Um corredor leve tem:

- revisão curta de dado e segurança antes de qualquer piloto com informação real;
- padrão mínimo de log, acesso e desligamento;
- uma pessoa de plataforma ou segurança com hora reservada, para não virar fila de meses;
- exceção com prazo, nunca exceção permanente.

O tech manager negocia esse corredor antes de precisar dele no meio do piloto.

## O ofício de intraempreender

Para quem lidera o squad da aposta:

- Escreva a hipótese no primeiro dia e mostre o limiar ao sponsor.
- Fale com quem vive o problema, não só com quem torce pela ideia.
- Traga má notícia cedo, enquanto ainda há caixa político.
- Não aumente o time para parecer importante. Time grande antes de encaixe multiplica coordenação.
- Documente o que se aprendeu de um jeito que sobreviva à sua saída. Inovação cuja memória está numa pessoa só já morreu.
- Cuide da relação com os times do core. Você vai precisar deles para escalar, e eles lembram de quem tratou a operação com desprezo.

Para quem lidera o core:

- Não ridicularize o piloto nem exija que ele nasça com a maturidade do sistema de dez anos.
- Exija o mínimo de segurança e de desligamento.
- Quando a evidência for boa, participe da escala em vez de redesenhar do zero por orgulho.

## Teatro de inovação

Sinais de que o programa é vitrine:

- hackathon obrigatório seguido de nenhum horário para continuar;
- métrica do laboratório é quantidade de ideias e de posts;
- nenhum experimento tem critério de morte;
- nenhum experimento mudou um roadmap;
- as pessoas do programa são as mais juniores, sem sponsor, “para elas aprenderem”;
- falha é celebrada em frase de pôster e punida na avaliação individual.

Se você reconhecer o programa nisso, o trabalho de tech manager é recusar mais uma vitrine e propor uma aposta só, com as sete condições da seção anterior. Uma aposta real ensina mais do que um portfólio de post-its.

## Armadilhas

- Autonomia sem estratégia: o time busca um problema que a empresa não pretende resolver.
- Sponsor que quer crédito e não quer má notícia.
- Canibalização tratada como tabu. Às vezes o produto novo precisa incomodar o antigo. Isso se decide na política, não se descobre por acidente no piloto.
- Escalar para dezenas de pessoas no primeiro sinal positivo.
- Deixar o piloto no ar, com usuário real, depois de “encerrado”.
- Usar intraempreendedorismo para contornar acordo trabalhista, regulação ou controle interno. Atalho aí não é velocidade; é passivo.

## Checklist

- [ ] A aposta está ligada a um diagnóstico que a liderança reconhece.
- [ ] Há sponsor com poder de acesso e de decisão.
- [ ] Tempo das pessoas está reservado de verdade, separado do incidente do core.
- [ ] Financiamento é por etapa, com critério de morte escrito.
- [ ] Regra de marca, dado e produção está combinada.
- [ ] Existe corredor leve de segurança e desligamento.
- [ ] O caminho de volta das pessoas e o dono da escala estão previstos.
- [ ] O fórum de decisão olha a tabela de hipóteses, não só a demo.

## Para ir além

- Eric Ries — *The Lean Startup*, e depois *The Startup Way*, sobre inovação em empresa estabelecida.
- Steve Blank — customer development aplicado a corporações.
- Tendayi Viki, Dan Toma e Esther Gons — *The Corporate Startup*.
- *Good Strategy Bad Strategy*, Richard Rumelt, para não iniciar aposta sem diagnóstico.
