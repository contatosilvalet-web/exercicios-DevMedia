const dados = [
    { ano: 2010, salario: 510, ipca: 5.91 },
    { ano: 2011, salario: 545, ipca: 6.50 },
    { ano: 2012, salario: 622, ipca: 5.84 },
    { ano: 2013, salario: 678, ipca: 5.91 },
    { ano: 2014, salario: 724, ipca: 6.41 },
    { ano: 2015, salario: 788, ipca: 10.67 },
    { ano: 2016, salario: 880, ipca: 6.29 },
    { ano: 2017, salario: 937, ipca: 2.95 },
    { ano: 2018, salario: 954, ipca: 3.75 },
    { ano: 2019, salario: 998, ipca: 4.31 },
    { ano: 2020, salario: 1045, ipca: 4.52 }
];

const btnSalarios = document.getElementById('btnSalarios');
const btnIpca = document.getElementById('btnIpca');
const btnComparacao = document.getElementById('btnComparacao');

const tituloResultado = document.getElementById('tituloResultado');
const mensagem = document.getElementById('mensagem');
const conteudoResultado = document.getElementById('conteudoResultado');

function formatarMoeda(valor) {
    return valor.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });
}

function formatarPercentual(valor) {
    return valor.toLocaleString('pt-BR', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }) + '%';
}

function listarSalarios() {

    tituloResultado.textContent = 'Salários mínimos de 2010 a 2020';

    mensagem.textContent =
        'Confira a evolução do salário mínimo brasileiro no período.';

    let tabela = `
        <table>
            <thead>
                <tr>
                    <th>Ano</th>
                    <th>Salário mínimo</th>
                </tr>
            </thead>
            <tbody>
    `;

    for (let i = 0; i < dados.length; i++) {

        tabela += `
            <tr>
                <td>${dados[i].ano}</td>
                <td>${formatarMoeda(dados[i].salario)}</td>
            </tr>
        `;

    }

    tabela += `
            </tbody>
        </table>
    `;

    conteudoResultado.innerHTML = tabela;
}

function listarIpca() {

    tituloResultado.textContent = 'Inflação IPCA de 2010 a 2020';

    mensagem.textContent =
        'Confira a inflação anual medida pelo IPCA.';

    let tabela = `
        <table>
            <thead>
                <tr>
                    <th>Ano</th>
                    <th>Inflação IPCA</th>
                </tr>
            </thead>
            <tbody>
    `;

    for (let i = 0; i < dados.length; i++) {

        tabela += `
            <tr>
                <td>${dados[i].ano}</td>
                <td>${formatarPercentual(dados[i].ipca)}</td>
            </tr>
        `;

    }

    tabela += `
            </tbody>
        </table>
    `;

    conteudoResultado.innerHTML = tabela;
}

function compararSalarioInflacao() {

    tituloResultado.textContent =
        'Comparação entre crescimento salarial e IPCA';

    mensagem.textContent =
        'Compare o percentual de aumento do salário mínimo em relação à inflação anual.';

    let tabela = `
        <table>
            <thead>
                <tr>
                    <th>Ano</th>
                    <th>Salário mínimo</th>
                    <th>Crescimento salarial</th>
                    <th>Inflação IPCA</th>
                    <th>Diferença</th>
                </tr>
            </thead>
            <tbody>
    `;

    for (let i = 0; i < dados.length; i++) {

        let crescimento = null;
        let diferenca = null;

        if (i > 0) {

            const salarioAtual = dados[i].salario;
            const salarioAnterior = dados[i - 1].salario;

            crescimento =
                ((salarioAtual - salarioAnterior) / salarioAnterior) * 100;

            diferenca = crescimento - dados[i].ipca;

        }

        let classe = '';

        if (diferenca !== null) {

            classe = diferenca >= 0 ? 'positivo' : 'negativo';

        }

        tabela += `
            <tr>
                <td>${dados[i].ano}</td>

                <td>${formatarMoeda(dados[i].salario)}</td>

                <td>
                    ${crescimento === null
                        ? '---'
                        : formatarPercentual(crescimento)}
                </td>

                <td>${formatarPercentual(dados[i].ipca)}</td>

                <td class="${classe}">
                    ${diferenca === null
                        ? '---'
                        : (diferenca >= 0 ? '+' : '') +
                          formatarPercentual(diferenca)}
                </td>
            </tr>
        `;

    }

    tabela += `
            </tbody>
        </table>
    `;

    const salarioInicial = dados[0].salario;
    const salarioFinal = dados[dados.length - 1].salario;

    const crescimentoTotal =
        ((salarioFinal - salarioInicial) / salarioInicial) * 100;

    conteudoResultado.innerHTML = tabela;

    conteudoResultado.innerHTML += `
        <div class="resumo">
            <strong>Resumo do período:</strong><br>

            Salário em 2010: ${formatarMoeda(salarioInicial)}<br>

            Salário em 2020: ${formatarMoeda(salarioFinal)}<br>

            Crescimento nominal acumulado do salário:
            <strong>${formatarPercentual(crescimentoTotal)}</strong>
        </div>
    `;

}

btnSalarios.addEventListener('click', listarSalarios);

btnIpca.addEventListener('click', listarIpca);

btnComparacao.addEventListener('click', compararSalarioInflacao);
