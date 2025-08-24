document.addEventListener("DOMContentLoaded", function () {
    const searchInput = document.getElementById("search-bar");
    const musicList = document.querySelectorAll(".music-item");

    searchInput.addEventListener("keydown", function (event) {
        if (event.key === "Enter") { // Captura Enter em todos os dispositivos
            event.preventDefault();
            const query = searchInput.value.toLowerCase().trim(); // Obtém o texto digitado

            let found = false; // Variável para saber se encontrou a música

            for (let music of musicList) {
                const musicName = music.textContent.toLowerCase();

                if (musicName.includes(query)) {
                    music.scrollIntoView({ behavior: "smooth", block: "center" }); // Rola até a música
                    
                    // Cria um span para destacar apenas 100px
                    const highlightSpan = document.createElement("span");
                    highlightSpan.textContent = music.textContent;
                    highlightSpan.style.backgroundColor = "#db555593";
                    highlightSpan.style.padding = "2px 5px";
                    highlightSpan.style.display = "inline-block";
                    highlightSpan.style.transition = "background-color 1s ease-in-out, opacity 1s ease-in-out";

                    music.innerHTML = "";
                    music.appendChild(highlightSpan);

                    found = true;

                    // Remove o destaque com fade out após 3 segundos
                    setTimeout(() => {
                        highlightSpan.style.opacity = "transparent"; // Faz fade out
                    }, 2000);

                    setTimeout(() => {
                        music.innerHTML = highlightSpan.textContent; // Remove o span e volta ao normal
                    }, 3000);

                    break; // Para ao encontrar a primeira correspondência
                }
            }

            if (!found) {
                alert("Música não encontrada!"); // Se não encontrar, exibe um alerta
            }
        }
    });
});