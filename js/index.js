function login(event) {
    event.preventDefault();
    const email = document.getElementById('email').value;
    const senha = document.getElementById('senha').value;

    if (email === 'teste@gmail.com' && senha === '12345'){
        window.location.href = 'menu.html';
    } else {
        alert('Usuário ou senha inválidos');
    }
}