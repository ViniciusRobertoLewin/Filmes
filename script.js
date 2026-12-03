document.addEventListener("DOMContentLoaded", () => {
    configurarRolagemSuave();
    configurarBuscaNoCatalogo();
    configurarAvaliacoes();
    configurarContato();
});

/* ==========================================================================
   1. ROLAGEM SUAVE NOS LINKS INTERNOS
   ========================================================================== */
function configurarRolagemSuave() {
    const linksInternos = document.querySelectorAll('a[href^="#"]');

    linksInternos.forEach(link => {
        link.addEventListener("click", (evento) => {
            const idAlvo = link.getAttribute("href");
            if (idAlvo === "#") return;

            const elementoAlvo = document.querySelector(idAlvo);
            if (elementoAlvo) {
                evento.preventDefault();
                elementoAlvo.scrollIntoView({ behavior: "smooth" });
            }
        });
    });
}

/* ==========================================================================
   2. CAMPO DE BUSCA DINÂMICA NO CATÁLOGO
   ========================================================================== */
function configurarBuscaNoCatalogo() {
    const secaoCatalogo = document.getElementById("catalogo");
    const filmes = secaoCatalogo.querySelectorAll("article");

    // Cria o campo de busca dinamicamente via JS
    const containerBusca = document.createElement("div");
    containerBusca.style.marginBottom = "16px";
    containerBusca.innerHTML = `
        <label for="busca-filme"><strong>Buscar no catálogo:</strong> </label>
        <input type="text" id="busca-filme" placeholder="Digite nome ou gênero...">
    `;

    // Insere logo após o parágrafo introdutório da seção
    const paragrafoIntro = secaoCatalogo.querySelector("p");
    paragrafoIntro.insertAdjacentElement("afterend", containerBusca);

    const inputBusca = document.getElementById("busca-filme");

    inputBusca.addEventListener("input", () => {
        const termo = inputBusca.value.toLowerCase().trim();

        filmes.forEach(filme => {
            const textoFilme = filme.textContent.toLowerCase();
            filme.style.display = textoFilme.includes(termo) ? "block" : "none";
        });
    });
}

/* ==========================================================================
   3. FORMULÁRIO DE AVALIAÇÕES + HISTÓRICO NA TELA
   ========================================================================== */
function configurarAvaliacoes() {
    const secaoAvaliacoes = document.getElementById("avaliacoes");
    const formAvaliacao = secaoAvaliacoes.querySelector("form");

    // Cria container para exibir as avaliações enviadas
    const listaAvaliacoes = document.createElement("div");
    listaAvaliacoes.id = "lista-avaliacoes";
    listaAvaliacoes.innerHTML = "<h3>Avaliações recentes</h3><div id='itens-avaliacoes'></div>";
    secaoAvaliacoes.appendChild(listaAvaliacoes);

    const containerItens = document.getElementById("itens-avaliacoes");

    // Carrega avaliações salvas no navegador
    const avaliacoesSalvas = JSON.parse(localStorage.getItem("cineverse_avaliacoes")) || [];
    renderizarAvaliacoes(avaliacoesSalvas, containerItens);

    formAvaliacao.addEventListener("submit", (evento) => {
        evento.preventDefault();

        const nome = document.getElementById("nome-avaliacao").value.trim();
        const selectFilme = document.getElementById("filme");
        const filmeTexto = selectFilme.options[selectFilme.selectedIndex].text;
        const nota = document.getElementById("nota").value;
        const comentario = document.getElementById("comentario").value.trim();

        const novaAvaliacao = {
            nome,
            filme: filmeTexto,
            nota,
            comentario: comentario || "Sem comentários adicionais.",
            data: new Date().toLocaleDateString("pt-BR")
        };

        avaliacoesSalvas.unshift(novaAvaliacao);
        localStorage.setItem("cineverse_avaliacoes", JSON.stringify(avaliacoesSalvas));

        renderizarAvaliacoes(avaliacoesSalvas, containerItens);
        formAvaliacao.reset();
        alert(`Obrigado, ${nome}! Sua avaliação para "${filmeTexto}" foi publicada.`);
    });
}

function renderizarAvaliacoes(lista, container) {
    if (lista.length === 0) {
        container.innerHTML = "<p><em>Nenhuma avaliação enviada ainda. Seja o primeiro!</em></p>";
        return;
    }

    container.innerHTML = lista.map(item => `
        <article style="border-left: 3px solid #333; padding-left: 12px; margin-bottom: 12px;">
            <p><strong>${item.filme}</strong> — Nota: ${"⭐".repeat(Number(item.nota))} (${item.nota}/5)</p>
            <p>"${item.comentario}"</p>
            <small>Por <strong>${item.nome}</strong> em ${item.data}</small>
        </article>
    `).join("");
}

/* ==========================================================================
   4. FORMULÁRIO DE CONTATO
   ========================================================================== */
function configurarContato() {
    const secaoContato = document.getElementById("contato");
    const formContato = secaoContato.querySelector("form");

    formContato.addEventListener("submit", (evento) => {
        evento.preventDefault();

        const nome = document.getElementById("nome-contato").value.trim();
        const email = document.getElementById("email").value.trim();
        const selectAssunto = document.getElementById("assunto");
        const assuntoTexto = selectAssunto.options[selectAssunto.selectedIndex].text;

        alert(
            `Mensagem enviada com sucesso!\n\n` +
            `Remetente: ${nome} (${email})\n` +
            `Assunto: ${assuntoTexto}\n\n` +
            `A equipe CineVerse agradece o contato.`
        );

        formContato.reset();
    });
}