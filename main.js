const form = document.getElementById('form-contato');
const contatos = [];
let editIndex = null;

// Máscara automática de telefone: 1199999-9999
const inputTelefone = document.getElementById('telefone-contato');
inputTelefone.addEventListener('input', function(e) {
    let valor = e.target.value.replace(/\D/g, ''); // remove tudo que não é número
    if (valor.length > 11) valor = valor.slice(0, 11); // limita a 11 dígitos

    if (valor.length > 7) {
        e.target.value = valor.slice(0, 7) + '-' + valor.slice(7);
    } else {
        e.target.value = valor;
    }
});

// Validação do telefone
function validarTelefone(telefone) {
    const regex = /^\d{7}-\d{4}$/; // formato 1199999-9999
    if (!regex.test(telefone)) {
        alert("O telefone deve estar no formato 1199999-9999.");
        return false;
    }
    return true;
}

// Submissão do formulário
form.addEventListener('submit', function(e) {
    e.preventDefault();

    if (editIndex === null) {
        adicionaContato();
    } else {
        atualizaContato();
    }

    atualizaTabela();
});

// Adiciona contato
function adicionaContato() {
    const inputNome = document.getElementById('nome-contato');
    const inputEmail = document.getElementById('email-contato');
    const telefone = inputTelefone.value;

    if (!validarTelefone(telefone)) return;

    if (contatos.some(c => c.telefone === telefone || c.email === inputEmail.value)) {
        alert("Esse contato já foi cadastrado.");
        return;
    }

    contatos.push({
        nome: inputNome.value,
        telefone: telefone,
        email: inputEmail.value
    });

    limparFormulario();
}

// Atualiza contato
function atualizaContato() {
    const inputNome = document.getElementById('nome-contato');
    const inputEmail = document.getElementById('email-contato');
    const telefone = inputTelefone.value;

    if (!validarTelefone(telefone)) return;

    contatos[editIndex] = {
        nome: inputNome.value,
        telefone: telefone,
        email: inputEmail.value
    };

    editIndex = null;
    document.querySelector("form button").textContent = "Adicionar +";
    limparFormulario();
}

// Limpa formulário
function limparFormulario() {
    document.getElementById('nome-contato').value = '';
    document.getElementById('telefone-contato').value = '';
    document.getElementById('email-contato').value = '';
    document.getElementById('nome-contato').focus();
}

// Atualiza tabela
function atualizaTabela(filtro = "") {
    const corpoTabela = document.querySelector('tbody');
    corpoTabela.innerHTML = '';

    contatos
        .filter(contato =>
            contato.nome.toLowerCase().includes(filtro.toLowerCase()) ||
            contato.telefone.includes(filtro) ||
            contato.email.toLowerCase().includes(filtro.toLowerCase())
        )
        .forEach((contato, index) => {
            let linha = '<tr>';
            linha += `<td>${contato.nome}</td>`;
            linha += `<td>${contato.telefone}</td>`;
            linha += `<td>${contato.email}</td>`;
            linha += `
                <td>
                    <button class="btn-editar" onclick="editarContato(${index})">Editar</button>
                    <button class="btn-excluir" onclick="excluirContato(${index})">Excluir</button>
                </td>
            `;
            linha += '</tr>';
            corpoTabela.innerHTML += linha;
        });
}

// Excluir contato
function excluirContato(index) {
    contatos.splice(index, 1);
    atualizaTabela(document.getElementById('busca-contato').value);
}

// Editar contato
function editarContato(index) {
    const contato = contatos[index];

    document.getElementById('nome-contato').value = contato.nome;
    document.getElementById('telefone-contato').value = contato.telefone;
    document.getElementById('email-contato').value = contato.email;

    editIndex = index;
    document.querySelector("form button").textContent = "Salvar";
}

// Busca em tempo real
document.getElementById('busca-contato').addEventListener('input', function() {
    atualizaTabela(this.value);
});
