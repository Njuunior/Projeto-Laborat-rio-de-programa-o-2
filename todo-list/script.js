const form = document.getElementById('form-todo');
const input = document.getElementById('input-todo');
const lista = document.getElementById('lista-todos');
const contador = document.getElementById('contador');
const btnLimpar = document.getElementById('btn-limpar');
const dataAtual = document.getElementById('data-atual');

const opcoesData = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' };
dataAtual.textContent = new Date().toLocaleDateString('pt-BR', opcoesData);

const STORAGE_KEY = 'todo-list-tarefas';
let tarefas = carregarTarefas();

function carregarTarefas() {
    try {
        const dados = localStorage.getItem(STORAGE_KEY);
        return dados ? JSON.parse(dados) : [];
    } catch {
        return [];
    }
}

function salvarTarefas() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tarefas));
}

function renderizar() {
    lista.innerHTML = '';

    if (tarefas.length === 0) {
        lista.innerHTML = '<li class="lista-vazia"><span>nenhuma tarefa ainda — comece a escrever acima</span></li>';
    } else {
        tarefas.forEach((tarefa) => {
            const li = document.createElement('li');
            if (tarefa.concluida) li.classList.add('concluida');

            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.checked = tarefa.concluida;
            checkbox.addEventListener('change', () => alternarTarefa(tarefa.id));

            const texto = document.createElement('span');
            texto.textContent = tarefa.texto;

            const btnRemover = document.createElement('button');
            btnRemover.type = 'button';
            btnRemover.className = 'btn-remover';
            btnRemover.textContent = '×';
            btnRemover.title = 'Remover tarefa';
            btnRemover.addEventListener('click', () => removerTarefa(tarefa.id));

            li.appendChild(checkbox);
            li.appendChild(texto);
            li.appendChild(btnRemover);
            lista.appendChild(li);
        });
    }

    const pendentes = tarefas.filter((t) => !t.concluida).length;
    const concluidas = tarefas.filter((t) => t.concluida).length;

    contador.textContent = `${pendentes} tarefa(s) pendente(s)`;

    if (concluidas > 0) {
        btnLimpar.classList.remove('hidden');
    } else {
        btnLimpar.classList.add('hidden');
    }
}

function adicionarTarefa(texto) {
    const textoLimpo = texto.trim();
    if (!textoLimpo) return;

    tarefas.push({
        id: Date.now(),
        texto: textoLimpo,
        concluida: false,
    });

    salvarTarefas();
    renderizar();
}

function alternarTarefa(id) {
    tarefas = tarefas.map((t) =>
        t.id === id ? { ...t, concluida: !t.concluida } : t
    );
    salvarTarefas();
    renderizar();
}

function removerTarefa(id) {
    tarefas = tarefas.filter((t) => t.id !== id);
    salvarTarefas();
    renderizar();
}

function limparConcluidas() {
    tarefas = tarefas.filter((t) => !t.concluida);
    salvarTarefas();
    renderizar();
}

form.addEventListener('submit', (e) => {
    e.preventDefault();
    adicionarTarefa(input.value);
    input.value = '';
    input.focus();
});

btnLimpar.addEventListener('click', limparConcluidas);

renderizar();
