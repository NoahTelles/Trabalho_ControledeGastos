const despesas = carregarDespesas();
const tbodyD = document.getElementById('tabelaDespesas');

const entradas = carregarEntradas();
const tbodyE = document.getElementById('tabelaEntradas');

if (despesas.length === 0) {
    const trD = document. createElement('tr');
    const tdD = document.createElement('td');
    tdD.colSpan = 5;
    tdD.className = 'text-center';
    tdD.innerText = 'Nenhuma despesa cadastrada.';
    trD.appendChild(td);
    tbodyD.appendChild(tr);
} else {
    despesas.forEach(despesa => {
        const trD = document.createElement('tr');

        trD.innerHTML =`
            <td>${despesa.descricao}</td>
            <td>R$ ${Number(despesa.valor).toFixed(2)}</td>
            <td>${despesa.data}</td>
            <td>${despesa.categoria}</td>
            <td>
                <button class="btn btn-danger btn-sm" onclick="excluirDespesa('${despesa.id}')">
                    Excluir
                </button>
            </td>
        `;
        tbodyD.appendChild(trD);
    });
}

function excluirDespesa(id) {
    if (confirm('Deseja realmente excluir esta despesa?')) {
        removerDespesa(id);
        alert('Despesa excluída com sucesso!');
        location.reload();
    }
}

if (entradas.length === 0) {
    const trE = document. createElement('tr');
    const tdE = document.createElement('td');
    tdE.colSpan = 5;
    tdE.className = 'text-center';
    tdE.innerText = 'Nenhuma despesa cadastrada.';
    trE.appendChild(td);
    tbodyE.appendChild(tr);
} else {
    entradas.forEach(entrada => {
        const trE = document.createElement('tr');

        trE.innerHTML =`
            <td>${entrada.descricao}</td>
            <td>R$ ${Number(entrada.valor).toFixed(2)}</td>
            <td>${entrada.data}</td>
            <td>${entrada.categoria}</td>
            <td>
                <button class="btn btn-danger btn-sm" onclick="excluirEntrada('${entrada.id}')">
                    Excluir
                </button>
            </td>
        `;
        tbodyE.appendChild(trE);
    });
}

function excluirEntrada(id) {
    if (confirm('Deseja realmente excluir esta entrada?')) {
        removerEntrada(id);
        alert('Entrada excluída com sucesso!');
        location.reload();
    }
}