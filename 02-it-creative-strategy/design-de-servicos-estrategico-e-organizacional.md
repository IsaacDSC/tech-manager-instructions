# Design de serviços, estratégico e organizacional

Parte do manual [IT Creative Strategy](./README.md).

Três desenhos se completam e costumam ser tocados por pessoas que não conversam:

- **Design de serviço** desenha a experiência ponta a ponta, incluindo o que acontece fora da tela: pessoas, canais, bastidores e processos de apoio.
- **Design estratégico** escolhe onde a organização vai jogar e como vai ganhar, dado um diagnóstico.
- **Design organizacional** desenha times, mandatos, interfaces e fóruns para que a estratégia e o serviço caibam na estrutura real.

O tech manager está no meio dos três. Promete sistema, depende de operação e herda uma estrutura que já empurra certa arquitetura.

## Por que isso importa

Produto digital falha em produção quando o backstage foi imaginado. A tela de “aprovação em um clique” esconde fila humana, exceção sem dono e um sistema legado que fecha às 18h. O usuário vive o serviço, não o repositório.

A falha seguinte é estrutural. Times cortados por camada técnica, sem dono da jornada, produzem integrações frágeis e muita coordenação. A lei de Conway, formulada por Melvin Conway, observa que sistemas tendem a espelhar a comunicação da organização que os produz. Se você quer uma jornada contínua e mantém três departamentos que só se falam por chamado, vai ganhar três sistemas e um fluxo de chamados.

## Design de serviço

Um serviço é o que a pessoa consegue realizar, ao longo do tempo, com a ajuda da organização. O software é um dos pontos de contato.

O artefato central é o **blueprint de serviço**. Camadas úteis:

1. Evidência física ou digital (tela, e-mail, comprovante, documento).
2. Ações de quem usa.
3. Linha da visibilidade.
4. Ações de quem atende na linha de frente (suporte, agência, time de sucesso).
5. Bastidores (backstage): o que o time faz sem o usuário ver.
6. Processos de apoio: sistemas, fornecedores, políticas, batch, compliance.

Faça o blueprint do caminho feliz e de pelo menos uma exceção frequente. A qualidade do serviço mora na exceção: pagamento divergente, documento ilegível, queda de integração, pessoa que não conclui sozinha.

Perguntas de tech manager ao olhar um blueprint:

- Qual passo depende de herói?
- Onde há espera invisível?
- Qual dado atravessa a linha da visibilidade, e ele está correto?
- O que acontece às 2h da manhã ou no fim de semana?
- Quem é dono do passo quando os dois sistemas discordam?

Se o blueprint só existe para a jornada de contratação e não para o uso contínuo, o cancelamento e o suporte, o desenho está pela metade. Serviço é temporal.

## Design estratégico

Estratégia criativa escolhe um problema que vale a pena e um conjunto coerente de ações. Richard Rumelt resume estratégia boa em três partes: diagnóstico, política orientadora e ações coerentes.

No contexto de TI:

- **Diagnóstico.** O que está acontecendo de verdade? Onde está o obstáculo que, se mover, desbloqueia o resto? “Estamos atrasados em digital” não é diagnóstico. “O cliente desiste porque a conferência cadastral leva três dias e o concorrente responde em minutos” é um começo.
- **Política orientadora.** A regra de escolha. Exemplo: “vamos automatizar a conferência dos casos fáceis e deixar especialista só na exceção”, ou “não vamos competir por aplicativo; vamos competir por tempo de resolução no canal que o cliente já usa”.
- **Ações coerentes.** Arquitetura, time, métrica, política de exceção e roadmap que obedecem à mesma regra. Uma ação que pede self-service e outra que aumenta a aprovação manual sem critério estão em guerra.

Design estratégico também diz onde não jogar. Cada iniciativa aceita é uma capacidade recusada em outro lugar. Peça essa lista. Estratégia sem exclusão é catálogo de desejos.

Horizonte ajuda a conversa, desde que não vire matriz de slide:

- Melhorar o serviço atual.
- Estender a oferta para um público ou um problema vizinho.
- Apostar em algo que pode tornar o modelo atual menos central.

O erro é financiar os três com o mesmo time, o mesmo KPI de eficiência e a mesma cadência de incidente. A aposta nova morre sufocada pela operação, ou a operação é abandonada por causa da aposta. Desenhe proteção diferente para cada horizonte. Isso reaparece em [Intraempreendedorismo](../04-lean-startup/intraempreendedorismo.md).

## Design organizacional

Estrutura é desenho de serviço interno. Perguntas:

- O time tem um fluxo de valor reconhecível ou um pedaço de camada (só front, só integração, só banco)?
- As interfaces entre times são colaboração intensa temporária, serviço com contrato, ou facilitação? *Team Topologies* (Skelton e Pais) usa exatamente esses modos. Colaboração permanente entre muitos times é sinal de fronteira errada, não de cultura colaborativa.
- Cabe na carga cognitiva de um time entender o que ele opera?
- Decisão de prioridade tem um lugar só? Dois donos de roadmap produzem fila dupla.

Mudança organizacional é cara. Não redesenhe o organograma no lugar de escrever um contrato entre times. Redesenhe quando a fronteira impede o serviço todos os trimestres, não quando uma iniciativa isolada foi difícil.

Conway ao contrário também é ferramenta: para obter uma arquitetura desejada, aproxime quem precisa decidir junto. Time de plataforma separado sem produto interno claro vira gargalo ou vira abandono. Time de jornada sem mandato sobre os dados da jornada vira fachada.

### O que explicitar ao desenhar um time

- Missão em uma frase, ligada a um usuário ou a um serviço interno.
- O que está dentro e fora do mandato.
- Métricas de sucesso que o time consegue mover.
- Dependências estruturais, não “vamos nos falando”.
- Dono da operação em horário crítico.

## Como conduzir uma iniciativa que atravessa os três

1. Blueprint do serviço atual, com dado de fila, erro e tempo. Sem romantizar.
2. Diagnóstico: qual obstáculo vale atacar agora.
3. Política de escolha e duas ou três ações coerentes, incluindo o que para.
4. Checagem organizacional: os times atuais conseguem operar o serviço novo? Se não, qual interface ou mandato muda.
5. Só então o plano de construção, em fatias que já entreguem um passo real do blueprint.

Pular para o passo 5 é o padrão. O papel do tech manager é segurar o salto até que 1–4 caibam em poucas páginas.

## Armadilhas

- Mapear jornada de cliente e ignorar o turno que executa o backstage.
- Chamar de estratégia um roadmap de features sem diagnóstico nem exclusão.
- Reorganizar times todo ano. A estrutura nunca chega a aprender.
- Criar squad “multidisciplinar” no papel e manter a meta, a carreira e o bônus só na especialidade de origem. A estrutura informal vence a formal.
- Desenhar exceção como “o humano resolve” sem capacidade, ferramenta e critério para esse humano.

## Checklist

- [ ] Existe blueprint do caminho feliz e de uma exceção real.
- [ ] Cada passo crítico tem dono no backstage.
- [ ] A estratégia do tema tem diagnóstico, regra de escolha e lista do que fica de fora.
- [ ] As ações de produto, arquitetura e operação não se contradizem.
- [ ] A fronteira dos times aguenta a jornada prometida, ou a mudança de mandato está explícita.
- [ ] Carga cognitiva e plantão foram considerados no desenho, não depois do lançamento.

## Para ir além

- Marc Stickdorn et al. — *This Is Service Design Doing*.
- Richard Rumelt — *Good Strategy Bad Strategy*.
- Melvin Conway — “How Do Committees Invent?”.
- Matthew Skelton e Manuel Pais — *Team Topologies*.
- Gerry McGovern — trabalho sobre custo de serviço e de conteúdo mal desenhado (útil como provocação de operação).
