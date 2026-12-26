const botao = document.querySelector("#botao")
const paragrafo = document.querySelector("#texto");
const textoOriginal = paragrafo.textContent;
const textoNovo = "a interação do site funcionou"

botao.addEventListener("click", () => {
    if (paragrafo.textContent === textoOriginal) {
        paragrafo.textContent = textoNovo
    } else {
        paragrafo.textContent = textoOriginal;
    }
});
