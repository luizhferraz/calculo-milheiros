function calculateMilheiro() {
    // Get form elements
    const pointsInput = document.getElementById('points');
    const valueInput = document.getElementById('value');
    const resultDiv = document.getElementById('result');
    const errorDiv = document.getElementById('error');

    // Reset previous messages
    resultDiv.classList.add('hidden');
    errorDiv.classList.add('hidden');

    // Get input values
    const points = parseFloat(pointsInput.value);
    const value = parseFloat(valueInput.value);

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