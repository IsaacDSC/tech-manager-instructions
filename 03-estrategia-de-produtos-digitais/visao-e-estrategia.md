# Visão e estratégia para produtos digitais

Parte do manual [Estratégia de Produtos Digitais](./README.md).

Visão é uma imagem compartilhada do futuro que o produto torna possível, concreta o bastante para orientar e estável o bastante para não mudar a cada sprint. Estratégia é o conjunto de escolhas que aproxima esse futuro dadas as restrições de agora: quem, qual problema, qual vantagem, qual modelo de sustentação, o que fica de fora.

Roadmap não é estratégia. É uma comunicação da sequência atual, sujeita a revisão quando a evidência mudar. Backlog não é roadmap. É a decomposição do trabalho mais próximo.

## Por que isso importa

Times sem visão entregam bem coisas que não se acumulam. Times com visão e sem estratégia acumulam temas inspiradores e brigam toda semana pela prioridade real. O tech manager sofre os dois casos na capacidade: ou a fila é aleatória, ou a visão não cabe no sistema que existe.

Estratégia também é o único argumento durável para dizer não a um pedido de alguém com cargo alto. Sem ela, cada não parece preferência pessoal e cada sim vira precedente.

## Visão que serve ao trabalho

Uma visão útil responde:

- Quem se beneficia?
- Qual progresso passa a ser normal?
- O que muda na operação ou no mercado se isso for verdade?

Exemplo fraco: “Ser a plataforma líder e inovadora de experiência omnichannel.” Não exclui nada e não orienta trade-off.

Exemplo mais útil: “Um pequeno comércio consegue vender, receber e conciliar no mesmo dia, no celular, sem planilha e sem especialista.” Dá para discordar, dá para derivar métrica, dá para saber que certos projetos não servem.

A visão não precisa caber em camiseta. Precisa caber na memória de quem prioriza. Se o time não consegue repeti-la com as próprias palavras, ela ainda é texto de apresentação.

Revise visão com pouca frequência. Mudá-la todo trimestre ensina que visão é slogan da campanha atual. Mude quando o diagnóstico do mundo mudou, não quando a meta do semestre apertou.

## Estratégia: diagnóstico, regra, ações

Richard Rumelt descreve o núcleo de uma estratégia boa:

1. **Diagnóstico.** A situação e o obstáculo crucial.
2. **Política orientadora.** A abordagem geral que enfrenta esse obstáculo.
3. **Ações coerentes.** O que a organização vai fazer, em conjunto, para a política ser real.

Aplicado a produto digital:

| Peça | Pergunta | Exemplo |
| --- | --- | --- |
| Diagnóstico | Onde dói e por que as alternativas falham? | Comerciantes abandonam a conciliação porque os identificadores não batem entre maquininha, banco e nota |
| Política | Qual é a regra de ataque? | Unificar o identificador no momento da venda e tratar exceção só acima de um valor |
| Ações | O que entra junto? | Mudança no contrato da maquininha, evento único de pagamento, fila de exceção com dono, métrica de fechamento no mesmo dia |

Se as ações não couberem na mesma política, você tem um portfólio de projetos, não uma estratégia.

### O que mais precisa estar escolhido

- **Público.** Quem é o centro nesta versão, e quem fica para depois. “Todos os clientes” é ausência de escolha.
- **Problema.** Um núcleo, não a lista de dores do workshop.
- **Alternativa.** Contra o que a pessoa compara, incluindo planilha, telefone e “não fazer”.
- **Vantagem.** Por que este produto consegue e outro não: dado, distribuição, confiança, custo de troca, conhecimento do domínio, integração com a operação.
- **Modelo.** Quem paga, quem opera, qual custo não pode explodir com o uso.
- **Princípios de trade-off.** Por exemplo: “confiabilidade do fechamento diário vale mais do que uma funcionalidade nova de marketing”. Princípio serve na semana em que dois pedidos bons competem.

Escreva isso em duas páginas. Estratégia que só existe em deck de quarenta slides não é consultada na hora do não.

## Do estratégia ao roadmap

Um roadmap honesto mostra intenção e sequência, não um contrato falso de datas distantes.

Uma forma que funciona é agora / próximo / depois:

- **Agora.** O que está em construção, com resultado esperado e o que fica de fora.
- **Próximo.** O que foi escolhido em seguida, ainda sujeito a discovery.
- **Depois.** Direções possíveis, sem estimativa de precisão teatral.

Data cabe quando há obrigação externa real: regulação, contrato, janela de negócio. Aí a variável de ajuste é escopo, não a ficção de que tudo cabe. Diga isso em voz alta.

Cada item de roadmap deveria citar a política que ele serve. Item órfão é candidato a sair.

## O papel da tecnologia na estratégia

Estratégia de produto ignorante da técnica escolhe vantagem que a arquitetura não sustenta. O tech manager traz, cedo:

- o que é caro de mudar (dado, contrato de integração, identidade);
- o que é caro de operar (suporte manual, modelo de IA sem avaliação, plantão);
- onde está a fragilidade que impede a promessa (conciliação, latência, segurança);
- opções de caminho com custos diferentes, não um único “não dá”.

Às vezes a estratégia técnica é o produto: plataforma interna, self-service de dados, confiabilidade como oferta para outros times. Trate com o mesmo rigor de público e problema. “Plataforma para tudo” repete o erro de “produto para todos”.

## Como usar a estratégia na semana

Na reunião de prioridade, a primeira pergunta não é “qual a estimativa?”. É “isto serve à política orientadora, a uma obrigação externa ou a uma saúde do sistema sem a qual a política morre?”. Os três podem entrar. O que não serve a nenhum dos três espera.

Quando entrar um pedido fora da estratégia, registre a exceção: quem decidiu, por qual razão, até quando, e o que saiu para caber. Exceção sem memória vira a estratégia real.

## Armadilhas

- Visão adjetiva, sem pessoa e sem progresso.
- Estratégia como lista de objetivos numéricos. Meta não escolhe caminho.
- Roadmap anual com datas que ninguém pretende cumprir, usado só para acalmar a diretoria.
- Misturar muitos públicos na mesma versão para não conflitar com nenhuma área.
- Tecnologia trazida depois do anúncio. O custo verdadeiro aparece como “atraso”.
- Mudar a estratégia sem matar o trabalho incompatível já em curso.

## Checklist

- [ ] A visão cabe na fala do time e nomeia quem se beneficia e qual progresso.
- [ ] Há diagnóstico, política de escolha e ações que não se contradizem.
- [ ] Público, problema, alternativa e vantagem estão escritos.
- [ ] Existe lista do que não será feito neste ciclo.
- [ ] O roadmap separa agora, próximo e depois, e cada item agora cita a política que serve.
- [ ] Restrições técnicas e operacionais entraram antes do compromisso público.

## Para ir além

- Richard Rumelt — *Good Strategy Bad Strategy*.
- Marty Cagan — *Inspired* e *Empowered*.
- Gibson Biddle — ensaios sobre estratégia de produto (DHM: delight, hard to copy, margin-enhancing), úteis como checklist de vantagem.
- *Escaping the Build Trap*, Melissa Perri.
