function formatarCampoPontos() {
    // Formatação automática do campo de pontos
    const pointsInput = document.getElementById('points');
    pointsInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value) {
            value = value.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
        }
        e.target.value = value;
    });
}

function formatarCampoValor() {
    // Formatação automática do campo de valor
    const valueInput = document.getElementById('value');
    valueInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        // Remove zeros à esquerda
        value = value.replace(/^0+/, '');
        if (value.length > 2) {
            let intPart = value.slice(0, -2);
            let decimalPart = value.slice(-2);
            // Se intPart estiver vazio, coloca 0
            intPart = intPart ? intPart.replace(/\B(?=(\d{3})+(?!\d))/g, '.') : '0';
            value = intPart + ',' + decimalPart;
        } else if (value.length === 2) {
            value = '0,' + value;
        } else if (value.length === 1) {
            value = '0,0' + value;
        } else {
            value = '';
        }
        e.target.value = value;
    });
}

function calculateMilheiro() {
    // Get form elements
    const pointsInput = document.getElementById('points');
    const valueInput = document.getElementById('value');
    const resultDiv = document.getElementById('result');
    const errorDiv = document.getElementById('error');

    // Reset previous messages
    resultDiv.classList.add('hidden');
    errorDiv.classList.add('hidden');

    // Obter valores formatados e converter para número
    const points = parseInt(pointsInput.value.replace(/\./g, ''));
    const value = parseFloat(valueInput.value.replace(/\./g, '').replace(/,/g, '.') );

    // Validate inputs
    if (!points || !value) {
        showError('Por favor, preencha todos os campos.');
        return;
    }

    if (points < 1000) {
        showError('A quantidade mínima de pontos é 1.000.');
        return;
    }

    if (value <= 0) {
        showError('O valor pago deve ser maior que zero.');
        return;
    }

    // Calculate milheiro value
    const milheiro = value / (points / 1000);

    // Show result
    resultDiv.textContent = `Você pagou R$ ${milheiro.toFixed(2)} por milheiro.`;
    resultDiv.classList.remove('hidden');
}

function showError(message) {
    const errorDiv = document.getElementById('error');
    errorDiv.textContent = message;
    errorDiv.classList.remove('hidden');
}

function limparCampos() {
    document.getElementById('points').value = '';
    document.getElementById('value').value = '';
    document.getElementById('result').classList.add('hidden');
    document.getElementById('error').classList.add('hidden');
}

// Chamar funções de formatação ao carregar o script
formatarCampoPontos();
formatarCampoValor();