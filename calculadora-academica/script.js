const inputN1 = document.getElementById('n1');
const inputN2 = document.getElementById('n2');
const btnCalcular = document.getElementById('btnCalcular');
const resultado = document.getElementById('resultado');

function validarNota(valor) {
    return !isNaN(valor) && valor >= 0 && valor <= 10;
}

function calcular() {
    const n1 = parseFloat(inputN1.value);
    const n2 = parseFloat(inputN2.value);

    if (!validarNota(n1) || !validarNota(n2)) {
        resultado.className = 'reprovado';
        resultado.textContent = 'Informe notas válidas entre 0 e 10.';
        resultado.classList.remove('hidden');
        return;
    }

    const mediaParcial = (n1 + n2) / 2;
    const mpFormatada = mediaParcial.toFixed(1);

    resultado.classList.remove('hidden', 'aprovado', 'recuperacao', 'reprovado');

    if (mediaParcial >= 7.0) {
        resultado.classList.add('aprovado');
        resultado.innerHTML = `Média Parcial: <strong>${mpFormatada}</strong><br>Aprovado direto!`;
    } else if (mediaParcial < 4.0) {
        resultado.classList.add('reprovado');
        resultado.innerHTML = `Média Parcial: <strong>${mpFormatada}</strong><br>Reprovado direto.`;
    } else {
        const notaNecessariaPF = 14 - mediaParcial;
        resultado.classList.add('recuperacao');

        if (notaNecessariaPF > 10) {
            resultado.innerHTML = `Média Parcial: <strong>${mpFormatada}</strong><br>Vai para a Prova Final, mas mesmo com nota 10 na PF não é possível atingir a média 7.`;
        } else {
            resultado.innerHTML = `Média Parcial: <strong>${mpFormatada}</strong><br>Vai para a Prova Final.<br>Você precisa tirar pelo menos <strong>${notaNecessariaPF.toFixed(1)}</strong> na PF.`;
        }
    }
}

btnCalcular.addEventListener('click', calcular);

inputN1.addEventListener('keypress', (e) => e.key === 'Enter' && calcular());
inputN2.addEventListener('keypress', (e) => e.key === 'Enter' && calcular());
