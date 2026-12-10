# Privacidade e as implicações sociais das tecnologias emergentes

Parte do manual [IA na Disrupção dos Negócios](./README.md).

Privacidade, no trabalho de tecnologia, é o controle legítimo sobre dados que identificam ou podem identificar alguém: o que se coleta, para qual fim, com qual base, por quanto tempo, quem acessa e o que acontece quando o dado atravessa um fornecedor de IA. Implicação social é o efeito do sistema para além do usuário direto — trabalho, acesso a serviço, confiança pública, meio ambiente, concentração de poder.

Os dois assuntos se encontram no mesmo lançamento. Um copiloto que cola histórico de cliente em modelo externo é, ao mesmo tempo, um problema de proteção de dados e uma escolha sobre quem captura valor com a vida das pessoas. O tech manager trata os dois antes do piloto, não na resposta a um incidente.

Este texto orienta a conversa. Não é aconselhamento jurídico. A Lei Geral de Proteção de Dados (Lei nº 13.709/2018) e as regras do seu setor mandam mais do que este manual.

## Por que isso importa

Dado é o combustível e o passivo. Modelos parecem melhores quanto mais contexto recebem, e o contexto da empresa quase sempre inclui dado pessoal, segredo comercial ou dado sensível (saúde, biometria, origem, crença, dado de criança, e outras categorias que a lei trata com rigor maior). O atalho de colar isso numa ferramenta pública é rápido e difícil de desfazer: você não controla retenção, treino futuro nem vazamento.

Há ainda efeito que não cabe num termo de consentimento. Automatizar triagem muda quem recebe cuidado primeiro. Monitorar produtividade com modelo muda o clima de trabalho. Gerar mídia sintética em escala muda o que as pessoas conseguem acreditar. O squad não “é dono” desses efeitos só porque o código está no repositório dele. A organização é.

## Privacidade aplicada ao uso de IA

### Princípios que viram pergunta de desenho

A LGPD organiza o tratamento em princípios. Em projeto, eles soam assim:

| Princípio | Pergunta no caso de IA |
| --- | --- |
| Finalidade | Para que este dado entra no modelo, em uma frase, sem “e outros usos futuros”? |
| Adequação | O uso combina com o que foi informado à pessoa e com o contexto em que o dado nasceu? |
| Necessidade | Dá para atingir o fim com menos dado, menos identificável, menos tempo de retenção? |
| Livre acesso e transparência | A pessoa consegue saber que houve tratamento automatizado e pedir informação? |
| Qualidade | O dado está correto o bastante para a consequência que ele gera? |
| Segurança | Acesso, criptografia, ambiente, fornecedor e log estão à altura do dano de um vazamento? |
| Prevenção | Que mau uso já antecipamos: reidentificação, prompt injection, vazamento via resposta do modelo? |
| Não discriminação | O tratamento evita efeito discriminatório ilícito? |
| Responsabilização | Quem demonstra, com registro, que isso foi cumprido? |

Se a resposta da necessidade for “mandamos o histórico inteiro porque é mais fácil”, o desenho ainda não começou.

### Base legal

Tratamento de dado pessoal precisa de base legal, não só de utilidade. As bases da LGPD incluem, entre outras, consentimento, obrigação legal, execução de contrato, legítimo interesse e proteção da vida. A escolha da base muda o que você pode fazer e o que a pessoa pode exigir. Consentimento escondido no fim de um termo longo, para um uso que a pessoa não consegue recusar de verdade, é frágil. Legítimo interesse não é coringa: exige balanceamento e não serve para qualquer fim.

Dado sensível tem regime mais restrito. Dado de criança e adolescente também. Setores como saúde têm deveres adicionais de sigilo. Não improvise a base na planning. Leve o caso ao encarregado de dados e ao jurídico com a finalidade escrita.

### O que muda com modelo e fornecedor

Perguntas mínimas antes de enviar qualquer coisa para fora:

- O conteúdo do cliente é usado para treinar modelo do fornecedor? O padrão está desligado?
- Onde o dado é processado e por quanto tempo fica retido?
- Quem do fornecedor, ou de suboperadores, consegue ver?
- Há acordo de tratamento compatível com a LGPD?
- Dado sensível está excluído, minimizado ou tokenizado?
- A resposta do modelo pode vazar dado de um usuário para outro (falha de isolamento, contexto compartilhado indevido)?
- Como se atende um pedido de exclusão ou de acesso se o dado já foi para log e para contexto?

Ferramenta “gratuita” de prompt no navegador, usada com texto de cliente, é tratamento de dado. Política interna precisa dizer o que pode e o que não pode ser colado, e oferecer caminho oficial. Proibição sem alternativa só empurra o uso para a sombra.

### Minimização prática

- Envie o trecho necessário, não o prontuário, o dossiê ou a pasta inteira.
- Prefira identificador opaco a nome, documento e contato, quando o modelo não precisa deles.
- Separe ambiente de piloto com dado real de dado de produção sem controle; piloto com dado real já é tratamento.
- Defina retenção de prompt, resposta e log. Log eterno “para melhorar o modelo” é outra finalidade.
- Não use dado de produção para treino sem base específica e sem avaliação de risco.

### Segurança que a IA acrescenta

Além do cuidado habitual com acesso e segredo:

- **Injeção de prompt.** Texto que chega de usuário ou de documento pode instruir o modelo a ignorar regra e exfiltrar contexto. Trate conteúdo externo como não confiável. Não coloque segredo no mesmo contexto.
- **Excesso de permissão de agente.** Ferramenta ligada ao modelo deveria poder o mínimo: ler um acervo, não escrever em sistema crítico, salvo decisão explícita.
- **Saída.** A resposta pode conter dado pessoal que não deveria estar naquela tela ou naquele e-mail. Filtre e teste.
- **Shadow AI.** Inventário do que o time já usa. O risco maior muitas vezes não é o projeto oficial.

## Implicações sociais

Tecnologia emergente redistribui custo e poder, mesmo quando o caso de uso é legítimo.

### Trabalho

Parte das tarefas de escrita, triagem, análise e código fica mais barata. Isso pode aliviar trabalho penoso e também pode ser usado para reduzir equipe antes de o processo estar estável, transferindo o erro para menos pessoas, mais pressionadas.

O que a gestão pode fazer de concreto:

- redesenhar o ofício com quem executa, em vez de só anunciar ganho de produtividade;
- não usar monitoramento íntimo (tecla, câmera, “engajamento”) como primeiro caso de IA;
- ser honesto na comunicação quando a tecnologia muda a necessidade de vagas;
- investir em habilidade nova para quem fica, inclusive a habilidade de revisar máquina.

Prometer que “ninguém será afetado” quando a meta do projeto é reduzir esforço pela metade não é ética; é comunicação que vai quebrar.

### Acesso e desigualdade

Sistema treinado e testado num público erra no outro. Serviço que só funciona para quem tem certo aparelho, certa língua ou certa fluência digital empurra o restante para fila pior — ou para fora. Em serviço essencial, o canal humano não pode ser sucateado no mesmo ritmo em que o canal automatizado é celebrado.

Pergunte quem fica de fora do piloto e se o piloto, ao virar padrão, piora a vida de quem ficou de fora.

### Confiança e informação

Geração barata de texto, imagem e voz facilita fraude, golpe e desinformação. Mesmo o uso bem-intencionado, se não se identifica, ensina o público a desconfiar de tudo — inclusive da comunicação verdadeira da sua instituição.

Prática mínima: identificar conteúdo sintético quando ele pode ser confundido com pessoa ou com fato institucional; não clonar voz ou rosto sem base clara; ter canal de denúncia de uso enganoso da sua marca.

### Concentração

Depender de poucos provedores de modelo concentra capacidade e cria fragilidade sistêmica. Isso não obriga cada empresa a treinar o próprio modelo. Obriga a camada própria de avaliação, a portabilidade razoável e a não exclusividade cega. Concentração também aparece dentro da empresa: quem tem a ferramenta oficial ganha velocidade; quem não tem fica para trás. Distribua acesso junto com a regra de uso.

### Meio ambiente

Treinar e servir modelo consome energia e água em data centers, em escala muito desigual conforme o modelo e o uso. Para o tech manager, a alavanca local é não chamar o maior modelo para tarefa que um modelo menor ou uma busca resolve, e não deixar agente em loop caro “porque a demo impressiona”. Custo financeiro e custo ambiental, aqui, apontam para o mesmo desenho: o menor sistema que atende o limiar de qualidade.

## Um gate único com o capítulo de ética

Antes de ligar piloto com dado real, a página do caso deveria ter, além das perguntas de [Ética em IA](./etica-em-ia.md):

- categorias de dado e bases legais indicadas, revistas por quem responde por privacidade;
- fornecedores e se o conteúdo treina modelo de terceiro;
- minimização e retenção;
- ameaça principal (vazamento, discriminação, engano, efeito sobre trabalhadores) e a mitigação;
- como desligar e a quem avisar.

Sem essa página, o piloto com dado real não começa. Protótipo com dado sintético ou público pode andar enquanto a página não fecha — e isso já é um desenho responsável, não uma trava.

## Armadilhas

- “Anonimizado” usado como palavra mágica. Dado que ainda identifica alguém por combinação não deixou de ser pessoal.
- Piloto “interno” com dado de cliente tratado como se interno não fosse tratamento.
- Termo de uso do fornecedor lido só pelo time de compras, separado do desenho técnico.
- Ferramenta liberada para a empresa inteira antes da regra do que pode ser colado.
- Medir produtividade de empregado com dado coletado para outra finalidade.
- Canal humano removido assim que o bot entra, sem evidência de que o bot resolve o caso difícil.

## Checklist

- [ ] Finalidade, necessidade e base legal foram discutidas antes do acesso ao dado.
- [ ] Dado sensível e dado de criança têm tratamento específico, ou estão fora do caso.
- [ ] O contrato do fornecedor cobre retenção, treino e suboperadores.
- [ ] Há regra clara do que não se cola em ferramenta pública, e uma alternativa oficial.
- [ ] Prompt, log e saída têm retenção e controle de acesso.
- [ ] Agente tem permissão mínima e conteúdo externo é tratado como não confiável.
- [ ] O efeito sobre quem executa o trabalho e sobre quem fica fora do canal digital está descrito.
- [ ] Existe jeito de desligar o tratamento e atender pedido de titular junto com privacidade.

## Para ir além

- Lei nº 13.709/2018 (LGPD) e os guias da Autoridade Nacional de Proteção de Dados.
- Orientação do encarregado de dados da sua organização — este manual não a substitui.
- NIST AI RMF e, se houver operação na Europa, as obrigações do AI Act e do GDPR aplicáveis ao caso.
- [Discussões sobre ética em IA](./etica-em-ia.md), para o gate de dano e prestação de contas que acompanha o gate de privacidade.
