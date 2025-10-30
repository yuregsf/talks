---
title: "Como programar sem Copilot"
sub_title: (ou como ser um dev melhor)
author: Yure Gabriel
---

Agenda
===

Disclaimer
===

### Use IA

Nessa talk não tem como objetivo falar mal de LLMs, ChatGPT, Copilot. Recomendo até que utilize alguma IA. Ela acelera seu trabalho, ajuda muito com descobertas e dúvidas. Aproveite enquanto é de graça!

### Minha experiência

Aqui quero apenas deixar claro que vou falar quase que exclusivamente sobre a minha experiência como desenvolvedor. Então se deixei de falar sobre algo que você considera muito importante ou que te ajuda podemos conversar depois, ficarei muito feliz em saber. Esse é um dos meus assuntos favoritos!

Por que sem copilot?
===

### Minha primeira experiência

Antes de responder, quero contar um pouco sobre o primeiro projeto que participei. Com 16 anos entrei em um projeto para desenvolver um aplicativo tendo estudado menos de uma semana de React Native. Na época eu já sabia programar, mas eu não sabia nada sobre Javascript, muito menos React Native. Aceitei o desafio mesmo assim.

Porém os atalhos que tomei não demoraram para me morder. Não consegui entregar duas telas completas. Todos os componentes com mais de mil linhas fácil. Fui colocado pra fora no segundo mês.

Mas essa experiência me serviu como motivação para entender por completo os fundamentos que eu não tinha. A partir daí fui aprender Javascript, React, Typescript. Eu almoçava documentações.

### "Como você consegue resolver os problemas sem abrir o StackOverflow?"

Pula alguns anos, agora em 2021, já estava trabalhando há um ano. Um dos meus colegas de trabalho estava aprendendo React e tinha muita dificuldade para resolver as tasks. Então eu sempre ajudava ele, principalmente com detalhes de React e Javascript.

Então em um dia qualquer, enquanto compartilhava minha tela, ele pergunta "Como você consegue resolver os problemas sem abrir o StackOverflow?".

Agora respondendo "por que sem copilot?": porquê o StackOverflow tá fora de moda!

Não busque com os olhos
===

O primeiro ponto que eu quero falar é sobre como utilizar o editor de texto para navegar.

Vou comentar sobre funcionalidades básicas, como:

- Fuzzy Search
- ctrl+f
- Autocomplete
- Ir para definição
- Referências
- Ir para implementação

Como isso pode me ajudar a ter autonomia?

- Diminui carga mental de procurar por um arquivo ou método
- Entender o caminho que os dados percorrem
- Encontrar código parecido

Não leia linha por linha
===

Ao ler o código, não leia linha por linha. Leia blocos de código.

Ao tentar resolver um problema ou entender um fluxo, geralmente somos tentados a ler linha por linha.
Porém isso acaba cansando rapidamente quando encontramos funções com centenas de linhas.
Para isso é importante quebrar a leitura em pedaços menores que nos ajudam a ter uma noção geral do que aquele código está fazendo.

Por exemplo podemos dividir nossa leitura em:
1. Cabeçalho da função
2. Validações ou condições de entrada da função
3. Regras de negócio e iterações
4. Corpo da condição ou iteração importante

Como isso pode me ajudar a ter autonomia?

- Reconhecer padrões
- Formação de modelos mentais

Não se desespere
===

Quando estamos tentando resolver um problema por horas é muito fácil não perceber erros óbvios.
Por isso é importante criar sanity checks e checkpoints que validam o esforço exercido.

Por exemplo:
Estamos desenvolvendo um novo método, muito complexo, que irá substituir uma funcionalidade.
Quando começamos a testar percebemos que esse método não retorna o resultado esperado.
A partir daí começamos a olhar cada condição, cada linha, cada chamada de API a fim de entender o problema.
Mas no final apenas esquecemos de chamar o método.

* Sanity check: "Hello World!" que valida que o código mais básico funciona
* Checkpoint: um commit ou comentário que marca um ponto seguro, que já foi validado.

Como isso pode me ajudar a ter autonomia?

Valida o raciocínio próprio
Evita suposições erradas
Cria uma postura investigativa
O programador sabe que o que já está pronto funciona
Erros são detectados cedo
Monitora seu próprio processo de entendimento.

Recomendações
===

Tsoding
ThePrimeagen
TJ DeVries (teej_dv)
anthonywritescode
sphaerophoria
George Hotz

Referências
=== 

https://como-debugar-frontend.vercel.app/
http://catb.org/~esr/faqs/smart-questions.html

Conclusão
===

![image:width:50%](rubber-ducky.png)
