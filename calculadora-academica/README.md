# Calculadora Acadêmica

Aplicação web simples para calcular a situação acadêmica com base nas notas de N1 e N2.

## O que faz

- Recebe as notas **N1** e **N2** (de 0 a 10).
- Calcula a **Média Parcial (MP)**: `(N1 + N2) / 2`.
- Exibe o resultado conforme as regras:
  - **MP ≥ 7,0** → Aprovado direto.
  - **MP < 4,0** → Reprovado direto.
  - **MP entre 4,0 e 6,9** → Vai para a Prova Final (PF) e mostra a nota mínima necessária na PF (fórmula: `MF = (MP + PF) / 2`, sendo necessário MF ≥ 7).

## Como inicializar

### Opção 1 — Script na raiz do projeto

Na pasta `Projetos`, execute:

```powershell
.\run-calculadora.ps1
```

### Opção 2 — Abrir manualmente

Abra o arquivo `index.html` no navegador.

### Opção 3 — Servidor local (Python)

```powershell
cd calculadora-academica
python -m http.server 8081
```

Acesse: http://localhost:8081

## Estrutura

```
calculadora-academica/
├── index.html   # Estrutura da página
├── style.css    # Estilos
├── script.js    # Lógica de cálculo
└── README.md
```
