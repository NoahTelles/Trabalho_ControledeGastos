const STORAGE_KEY_D= 'despesas';
const STORAGE_KEY_E= 'entradas';

//Saídas
function carregarDespesas(){
    const dadosD = localStorage.getItem(STORAGE_KEY_D);
    return dadosD ? JSON.parse(dadosD) : [];
}

function salvarDespesa(despesa){
    const despesas = carregarDespesas();
    despesas.push(despesa);
    localStorage.setItem(STORAGE_KEY_D, JSON.stringify(despesas));
}

function removerDespesa(id){
    const despesas = carregarDespesas();
    const despesasAtualizadas = despesas.filter(item => item.id !== id);
    localStorage.setItem(STORAGE_KEY_D, JSON.stringify(despesasAtualizadas));
}

//Entradas
function carregarEntradas(){
    const dadosE = localStorage.getItem(STORAGE_KEY_E);
    return dadosE ? JSON.parse(dadosE) : [];
}

function salvarEntrada(entrada){
    const entradas = carregarEntradas();
    entradas.push(entrada);
    localStorage.setItem(STORAGE_KEY_E, JSON.stringify(entradas));
}

function removerEntrada(id){
    const entradas = carregarEntradas();
    const entradasAtualizadas = entradas.filter(item => item.id !== id);
    localStorage.setItem(STORAGE_KEY_E, JSON.stringify(entradasAtualizadas));
}