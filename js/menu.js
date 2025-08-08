const despesas = carregarDespesas();
const entradas = carregarEntradas();

const totalD = despesas.reduce((acc, item) => acc + Number(item.valor),0);
const totalE = entradas.reduce((acc, item) => acc + Number(item.valor),0);
const total = totalD - totalE;

document.getElementById('totalD').innerText = `R$ ${totalD.toFixed(2)}`;
document.getElementById('totalE').innerText = `R$ ${totalE.toFixed(2)}`;
document.getElementById('totalGasto').innerText = `R$ ${total.toFixed(2)}`;

const ultimasD = despesas.slice(-3).reverse();
const ulD = document.getElementById('ultimasDespesas');

if(ultimasD.lenght === 0){
    ulD.innerHTML = "<li class 'list-group-item'>Nenhuma despesa cadastrada.</li>";
} else{
    ultimasD.forEach(item =>{
        const liD = document.createElement('li');
        liD.className = 'list-group-item';
        liD.innerText = `${item.descricao} - R$ ${Number(item.valor).toFixed(2)} em ${item.data}`;
        ulD.appendChild(liD);
    })
}

const ultimasE = entradas.slice(-3).reverse();
const ulE = document.getElementById('ultimasEntradas');

if(ultimasE.lenght === 0){
    ulE.innerHTML = "<li class 'list-group-item'>Nenhuma despesa cadastrada.</li>";
} else{
    ultimasE.forEach(item =>{
        const liE = document.createElement('li');
        liE.className = 'list-group-item';
        liE.innerText = `${item.descricao} - R$ ${Number(item.valor).toFixed(2)} em ${item.data}`;
        ulE.appendChild(liE);
    })
}