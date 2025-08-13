const numeroLoja = "5581987284072"; //Subistituir pelo número com DDD, sem espaços
const carrinho = [];

document.querySelectorAll('.add-btn').forEach(botao => {
    botao.addEventListener('click',() => {
        const nome = botao.getAttribute('data-nome');
        carrinho.push(nome);
        alert(`${nome} adicionado ao pedido!`);
    });
});

document.getElementById('finalizar-pedido').addEventListener('click', () => {
    if (carrinho.length === 0) {
        alert("Você ainda não adicionou nenhum item.");
        return;
    }const listaProdutos = carrinho.map((item,i) => `${i + i}. ${item}`).join('\n');
    const mensagem = encodeURIComponent(`olá, gostaria de fazer o seguinte pedido:\n \n${listaProdutos}\n\nObrigado! 😊`);
    const url = `https://wa.me/${numeroLoja}?text=${mensagem}`;
    window.open(url, '_blank');
});