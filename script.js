const params = new URLSearchParams(window.location.search);
const pagina = params.get('pagina');

if (pagina === 'lista') {
  document.getElementById('paginaFormulario').style.display = 'none';
  document.getElementById('paginaLista').style.display = 'block';

  fetch('/feedbacks/dados')
    .then(res => res.json())
    .then(feedbacks => {
      const lista = document.getElementById('listaFeedbacks');
      const msgVazia = document.getElementById('msgVazia');

      if (feedbacks.length === 0) {
        msgVazia.style.display = 'block';
        return;
      }

      feedbacks.forEach((f, i) => {
        const li = document.createElement('li');
        li.innerHTML = `
          <strong>${f.nome}</strong>: ${f.comentario}
          <form action="/feedbacks/remover" method="POST" style="display:inline">
            <input type="hidden" name="index" value="${i}" />
            <button type="submit">Remover</button>
          </form>
        `;
        lista.appendChild(li);
      });
    });
}