// Botão Home
document.getElementById("btn-home").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Botão Cardápio
document.getElementById("btn-cardapio").addEventListener("click", () => {
    window.location.href = "cardapio.html";
});

// Botão Contato (WhatsApp)
document.getElementById("btn-contato").addEventListener("click", () => {
    window.open("https://wa.me/5599999999999", "_blank");
});

// Clicar na imagem do bolo → Ir para cardápio
document.querySelectorAll(".bolo").forEach(bolo => {
    bolo.addEventListener("click", () => {
        window.location.href = bolo.dataset.link;
    });
});
