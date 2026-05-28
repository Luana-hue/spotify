'use strict';

const buscar = async () => {
    const termo = document.getElementById("busca").value.trim();

    if (!termo) {
        alert("Digite o nome de um artista ou música para buscar!");
        return;
    }

    const url = `https://itunes.apple.com/search?term=${encodeURIComponent(termo)}&entity=song&limit=15`;

    try {
        
        document.getElementById("resultado").innerHTML = `
            <div class="text-center my-4">
                <div class="spinner-border text-primary" role="status"></div>
                <p class="mt-2 text-muted">Buscando músicas...</p>
            </div>`;

        const resposta = await fetch(url);
        const dados = await resposta.json();

        mostrarMusicas(dados.results);

    } catch (error) {
        console.error("Erro na API:", error);
        document.getElementById("resultado").innerHTML = `
            <div class="alert alert-danger text-center">
                Ocorreu um erro ao buscar as músicas. Verifique sua conexão com a internet.
            </div>`;
    }
};

const mostrarMusicas = (musicas) => {
 
    if (!musicas || musicas.length === 0) {
        document.getElementById("resultado").innerHTML = `
            <div class="alert alert-warning text-center">
                Nenhuma música encontrada para este termo.
            </div>`;
        return;
    }

    let html = "";

    musicas.forEach(m => {
       
        const capaGrande = m.artworkUrl100.replace("100x100bb.jpg", "200x200bb.jpg");

        html += `
            <div class="card mb-3 p-3 shadow-sm border-0">
                <div class="row align-items-center">
                    <div class="col-md-2 text-center col-4 mx-auto mb-3 mb-md-0">
                        <img src="${capaGrande}" class="img-fluid rounded shadow-sm" alt="Capa do álbum">
                    </div>

                    <div class="col-md-6 text-center text-md-start">
                        <h5 class="mb-1 text-truncate">${m.trackName}</h5>
                        <p class="mb-1 text-muted"><strong>Artista:</strong> ${m.artistName}</p>
                        <p class="mb-0 text-muted small"><strong>Álbum:</strong> ${m.collectionName || 'Single'}</p>
                    </div>

                    <div class="col-md-4 mt-3 mt-md-0">
                        <audio controls class="w-100">
                            <source src="${m.previewUrl}" type="audio/mpeg">
                            Seu navegador não suporta áudio.
                        </audio>
                    </div>
                </div>
            </div>
        `;
    });

    document.getElementById("resultado").innerHTML = html;
};

document.getElementById("busca").addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        buscar();
    }
});