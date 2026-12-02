/* ==========================================================================
   PEIXES.JS - fotos dos peixes (peixes.html)
   Ordem: 1) foto local em img/peixes/<id>.jpg; 2) foto remota (data-remoto),
   se existir; 3) ícone "Foto em breve".
   ========================================================================== */
(function () {
    "use strict";

    document.querySelectorAll(".especie__foto img").forEach(function (img) {
        const caixa = img.closest(".especie__foto");
        let tentouRemoto = false;

        function falhou() {
            const remoto = img.dataset.remoto;
            if (remoto && !tentouRemoto) {
                tentouRemoto = true;
                img.src = remoto;
            } else {
                caixa.classList.add("sem-foto");
            }
        }

        // Quando a foto carrega, ela também vira o fundo desfocado do cartão.
        function carregou() {
            caixa.style.setProperty("--foto-fundo", 'url("' + (img.currentSrc || img.src) + '")');
        }

        img.addEventListener("error", falhou);
        img.addEventListener("load", carregou);
        // Se o erro/carregamento aconteceu antes de este script rodar:
        if (img.complete && img.naturalWidth === 0) falhou();
        else if (img.complete) carregou();
    });
})();
