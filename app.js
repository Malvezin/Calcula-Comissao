const readline = require('readline/promises');

const interface = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function verificaComissao(valor) {
    if (valor <= 5000) {
        return 0.05;
    } else if (valor <= 10000) {
        return 0.07;
    } else {
        return 0.10;
    }
}

function calculaComissao(valor, taxa) {
    return valor * taxa;
}

async function iniciar() {
    const resposta = await interface.question('Digite o valor da venda: ');
    const venda = parseFloat(resposta);

    const taxa = verificaComissao(venda);
    const comissao = calculaComissao(venda, taxa);

    console.log('Valor da Venda: R$', venda.toFixed(2));
    console.log('Valor da Comissão: R$', comissao.toFixed(2));

    interface.close();
}

iniciar();