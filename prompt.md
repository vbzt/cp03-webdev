## Prompt 
Crie uma aplicação web completa em HTML, CSS e JavaScript puro, sem frameworks ou bibliotecas externas.

A aplicação simula um sistema de cadastro de livros. Ela deve ter duas telas: uma de login e uma de lista com CRUD completo.

**Tela de login:**

- Exibida ao carregar a página; a lista fica oculta até autenticação
- Credenciais válidas: usuário `aluno`, senha `fiap2025`
- Campos não podem ser enviados vazios, as mensagens de erro devem ser visíveis na tela, não no console
- Credenciais erradas também exibem mensagem de erro na tela

**Lista:**

- Armazenada em um array de strings (sem objetos)
- Deve conter pelo menos 3 itens iniciais
- Operações disponíveis: adicionar ao final, adicionar ao início, editar item por índice, remover item por índice
- Remoção deve usar o índice do item, não o valor, para não remover duplicatas acidentalmente
- Nenhum item pode ser salvo vazio, mensagem de erro visível na tela
- Ao editar, se o usuário cancelar ou confirmar com campo vazio, o item original deve permanecer
- A lista deve ser re-renderizada automaticamente a cada alteração

**Organização do código:**

- Toda lógica deve estar dentro de funções nomeadas
- Sem código solto fora de funções, exceto declaração de variáveis e a chamada inicial de renderização
- Tudo em um único arquivo HTML, com CSS e JS, em arquivos separados (index.html, style.css, script.js)