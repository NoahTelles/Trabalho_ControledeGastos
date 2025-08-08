document.getElementById('formDespesa').addEventListener('submit', function(event){
    event.preventDefault();

    const descricao = document.getElementById('descricao').value.trim();
    const valor = parseFloat(document.getElementById('valor').value);
    const data = document.getElementById('data').value;
    const categoria = document.getElementById('categoria').value;

    if(!descricao || isNaN(valor) || !data || !categoria) {
        alert('Por favor, preencha todos os campos corretamente.');
        return;
    }

    const despesa = {
        id: f=gerarIdUnico(),
        descricao,
        valor,
        data,
        categoria
    };

    salvarDespesa(despesa);

    alert('Despesa cadastrada com sucesso!');
    document.getElementById('formDespesa').reset();
});

function gerarIdUnico(){
    return '_' + Math.random().toString(36).substr(2, 9);
}