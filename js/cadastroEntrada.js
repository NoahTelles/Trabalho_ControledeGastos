document.getElementById('formEntrada').addEventListener('submit', function(event){
    event.preventDefault();

    const descricao = document.getElementById('descricao').value.trim();
    const valor = parseFloat(document.getElementById('valor').value);
    const data = document.getElementById('data').value;
    const categoria = document.getElementById('categoria').value;

    if(!descricao || isNaN(valor) || !data || !categoria) {
        alert('Por favor, preencha todos os campos corretamente.');
        return;
    }

    const entrada = {
        id: f=gerarIdUnico(),
        descricao,
        valor,
        data,
        categoria
    };

    salvarEntrada(entrada);

    alert('Entrada cadastrada com sucesso!');
    document.getElementById('formEntrada').reset();
});

function gerarIdUnico(){
    return '_' + Math.random().toString(36).substr(2, 9);
}