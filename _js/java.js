function validarFormulario() {
    const nomeRegex = /^[a-zA-Z\s]+$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const cpfRegex = /^\d{3}\.\d{3}\.\d{3}\-\d{2}$/;

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const cpf = document.getElementById("cpf").value;

    if (!nomeRegex.test(nome)) {
        alert("Nome inválido. Use apenas letras e espaços.");
        return false;
    }

    if (!emailRegex.test(email)) {
        alert("E-mail inválido. Insira um e-mail válido.");
        return false;
    }

    if (!cpfRegex.test(cpf)) {
        alert("CPF inválido. Insira um CPF válido.");
        return false;
    }

    return true;
}