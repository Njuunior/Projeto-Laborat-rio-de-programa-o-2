# To Do List

Aplicação web de lista de tarefas feita com HTML, CSS e JavaScript puro.

## O que faz

- **Adicionar** tarefas pelo formulário.
- **Marcar/desmarcar** tarefas como concluídas.
- **Remover** tarefas individualmente.
- **Limpar** todas as tarefas concluídas de uma vez.
- **Persistir** as tarefas no navegador (localStorage), mesmo após fechar a página.
- Exibir contador de tarefas pendentes.

## Como inicializar

### Opção 1 — Script na raiz do projeto

Na pasta `Projetos`, execute:

```powershell
.\run-todo-list.ps1
```

### Opção 2 — Abrir manualmente

Abra o arquivo `index.html` no navegador.

### Opção 3 — Servidor local (Python)

```powershell
cd todo-list
python -m http.server 8082
```

Acesse: http://localhost:8082

## Estrutura

```
todo-list/
├── index.html   # Estrutura da página
├── style.css    # Estilos
├── script.js    # Lógica da lista
└── README.md
```
