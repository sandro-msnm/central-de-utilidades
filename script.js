// ==========================================
// FUNÇÕES AUXILIARES DE INTERFACE
// ==========================================
function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function exibirErro(elementoId, mensagem) {
    const box = document.getElementById(elementoId);
    box.classList.add("erro");
    box.innerHTML = `<p><strong>Atenção:</strong> ${mensagem}</p>`;
}

// ==========================================
// A) CALCULADORA DE DESCONTOS
// ==========================================
function calcularValorFinalDesconto(precoOriginal, percentualDesconto) {
    const valorEconomizado = precoOriginal * (percentualDesconto / 100);
    return precoOriginal - valorEconomizado;
}

document.getElementById("form-desconto").addEventListener("submit", function (event) {
    event.preventDefault();

    const precoOriginal = Number(document.getElementById("desc-preco").value);
    const percentualDesconto = Number(document.getElementById("desc-percentual").value);
    const boxResultado = document.getElementById("res-desconto");

    if (isNaN(precoOriginal) || precoOriginal <= 0 || isNaN(percentualDesconto) || percentualDesconto < 0 || percentualDesconto > 100) {
        exibirErro("res-desconto", "Informe um preço maior que zero e um desconto entre 0% e 100%.");
        return;
    }

    const valorFinal = calcularValorFinalDesconto(precoOriginal, percentualDesconto);
    const valorEconomizado = precoOriginal - valorFinal;

    boxResultado.classList.remove("erro");
    boxResultado.innerHTML = `
        <p>Preço Original: ${formatarMoeda(precoOriginal)} | Desconto: ${percentualDesconto}%</p>
        <p><strong>Preço Final:</strong> ${formatarMoeda(valorFinal)} (Economia: ${formatarMoeda(valorEconomizado)})</p>
    `;
});

// ==========================================
// B) CALCULADORA DE PARCELAS
// ==========================================
function calcularValorParcela(valorTotal, quantidadeParcelas) {
    return valorTotal / quantidadeParcelas;
}

document.getElementById("form-parcelas").addEventListener("submit", function (event) {
    event.preventDefault();

    const valorTotal = Number(document.getElementById("parc-total").value);
    const quantidadeParcelas = Number(document.getElementById("parc-qtd").value);
    const boxResultado = document.getElementById("res-parcelas");

    if (isNaN(valorTotal) || valorTotal <= 0) {
        exibirErro("res-parcelas", "O valor total da compra deve ser maior que zero.");
        return;
    }

    if (isNaN(quantidadeParcelas) || quantidadeParcelas <= 0 || !Number.isInteger(quantidadeParcelas)) {
        exibirErro("res-parcelas", "Informe uma quantidade inteira de parcelas maior que zero.");
        return;
    }

    const valorParcela = calcularValorParcela(valorTotal, quantidadeParcelas);

    boxResultado.classList.remove("erro");
    boxResultado.innerHTML = `
        <p>Valor Total: ${formatarMoeda(valorTotal)} | Parcelas: ${quantidadeParcelas}x</p>
        <p><strong>Valor de Cada Parcela:</strong> ${formatarMoeda(valorParcela)} (Sem juros)</p>
    `;
});

// ==========================================
// C) SIMULADOR DE INVESTIMENTOS (USO DE FOR)
// ==========================================
function simularEvolucaoInvestimento(valorInicial, aporteMensal, taxaMensalPercentual, meses) {
    let saldo = valorInicial;
    const taxaDecimal = taxaMensalPercentual / 100;

    for (let i = 1; i <= meses; i++) {
        saldo = saldo + (saldo * taxaDecimal) + aporteMensal;
    }

    return saldo;
}

document.getElementById("form-investimento").addEventListener("submit", function (event) {
    event.preventDefault();

    const valorInicial = Number(document.getElementById("inv-inicial").value);
    const aporteMensal = Number(document.getElementById("inv-aporte").value);
    const taxaMensal = Number(document.getElementById("inv-taxa").value);
    const meses = Number(document.getElementById("inv-meses").value);
    const boxResultado = document.getElementById("res-investimento");

    if (
        isNaN(valorInicial) || valorInicial < 0 ||
        isNaN(aporteMensal) || aporteMensal < 0 ||
        isNaN(taxaMensal) || taxaMensal < 0 ||
        isNaN(meses) || meses <= 0 || !Number.isInteger(meses)
    ) {
        exibirErro("res-investimento", "Preencha valores válidos e um período inteiro maior que zero.");
        return;
    }

    const saldoFinal = simularEvolucaoInvestimento(valorInicial, aporteMensal, taxaMensal, meses);
    const totalInvestido = valorInicial + (aporteMensal * meses);
    const rendimentoObtido = saldoFinal - totalInvestido;

    boxResultado.classList.remove("erro");
    boxResultado.innerHTML = `
        <p><strong>Saldo Final:</strong> ${formatarMoeda(saldoFinal)}</p>
        <p>Total Investido: ${formatarMoeda(totalInvestido)} | Rendimento: ${formatarMoeda(rendimentoObtido)}</p>
    `;
});

// ==========================================
// D) DIVISOR DE DESPESAS (ARRAYS E OBJETOS)
// ==========================================
const listaDespesas = [];

function calcularTotalDespesas(despesas) {
    let total = 0;
    for (let i = 0; i < despesas.length; i++) {
        total += despesas[i].valor;
    }
    return total;
}

function calcularValorPorPessoa(totalDespesas, quantidadePessoas) {
    return totalDespesas / quantidadePessoas;
}

function atualizarResultadoDivisor(exibirAvisoVazio = false) {
    const quantidadePessoas = Number(document.getElementById("desp-pessoas").value);
    const boxResultado = document.getElementById("res-despesas");

    if (listaDespesas.length === 0) {
        if (exibirAvisoVazio) {
            exibirErro("res-despesas", "Adicione pelo menos uma despesa antes de dividir.");
        } else {
            boxResultado.classList.remove("erro");
            boxResultado.innerHTML = `
                <p><strong>Total Geral:</strong> R$ 0,00</p>
                <p><strong>Valor por Pessoa:</strong> R$ 0,00</p>
            `;
        }
        return;
    }

    if (isNaN(quantidadePessoas) || quantidadePessoas <= 0 || !Number.isInteger(quantidadePessoas)) {
        exibirErro("res-despesas", "Informe um número inteiro de pessoas maior que zero.");
        return;
    }

    const totalDespesas = calcularTotalDespesas(listaDespesas);
    const valorPorPessoa = calcularValorPorPessoa(totalDespesas, quantidadePessoas);

    boxResultado.classList.remove("erro");
    boxResultado.innerHTML = `
        <p><strong>Total Geral:</strong> ${formatarMoeda(totalDespesas)} (${quantidadePessoas} pessoa(s))</p>
        <p><strong>Valor por Pessoa:</strong> ${formatarMoeda(valorPorPessoa)}</p>
    `;
}

function renderizarListaDespesas() {
    const ul = document.getElementById("lista-despesas");
    ul.innerHTML = "";

    if (listaDespesas.length === 0) {
        ul.innerHTML = `<li class="vazio">Nenhuma despesa adicionada.</li>`;
        return;
    }

    for (let i = 0; i < listaDespesas.length; i++) {
        const item = listaDespesas[i];
        const li = document.createElement("li");

        const span = document.createElement("span");
        span.textContent = `• ${item.descricao} — ${formatarMoeda(item.valor)}`;

        const btnRemover = document.createElement("button");
        btnRemover.type = "button";
        btnRemover.className = "btn-remover";
        btnRemover.title = "Remover despesa";
        btnRemover.textContent = "✕";
        btnRemover.addEventListener("click", function () {
            listaDespesas.splice(i, 1);
            renderizarListaDespesas();
            atualizarResultadoDivisor(false); // Atualiza automaticamente ao remover
        });

        li.appendChild(span);
        li.appendChild(btnRemover);
        ul.appendChild(li);
    }
}

document.getElementById("form-add-despesa").addEventListener("submit", function (event) {
    event.preventDefault();

    const inputDesc = document.getElementById("desp-desc");
    const inputValor = document.getElementById("desp-valor");
    const descricao = inputDesc.value.trim();
    const valor = Number(inputValor.value);

    if (descricao === "" || isNaN(valor) || valor <= 0) {
        exibirErro("res-despesas", "Informe uma descrição e um valor maior que zero para adicionar.");
        return;
    }

    listaDespesas.push({ descricao, valor });
    renderizarListaDespesas();
    atualizarResultadoDivisor(false); // Atualiza automaticamente ao adicionar

    inputDesc.value = "";
    inputValor.value = "";
    inputDesc.focus();
});

document.getElementById("btn-dividir").addEventListener("click", function () {
    atualizarResultadoDivisor(true);
});

document.getElementById("desp-pessoas").addEventListener("input", function () {
    if (listaDespesas.length > 0) {
        atualizarResultadoDivisor(false);
    }
});