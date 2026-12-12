// Os formulários são demonstrações: nenhuma informação sai do navegador.
document.querySelectorAll('.demo-form').forEach((form) => {
    // Sem JavaScript o botão fica desativado, evitando um envio acidental.
    form.querySelector('button').disabled = false;
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        form.querySelector('[role="status"]').textContent = form.dataset.message;
        form.reset();
    });
});
