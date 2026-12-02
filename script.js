async function lerCafesAPI() {
    try {
        const retornoAPICafes = await fetch("https://databasesample.com/mock/coffee-recipe-app/coffee_recipes");

        if (!retornoAPICafes.ok) {
            throw new Error("Erro na requisição");
        }

        const dadosCafesAPI = await retornoAPICafes.json();
        return dadosCafesAPI;
    } catch (erro) {
        console.error("Falha ao buscar dados:", erro);
        return [];
    }
}

async function pesquisarCafes(input) {
    const dadosCafeAPI = await lerCafesAPI();

    const resultados = dadosCafeAPI.filter((cafe) =>
        cafe.recipe_name.toLowerCase().includes(input)
    );

    return resultados;
}

function lerFavoritos() {
    return JSON.parse(localStorage.getItem("favoritos")) || [];
}

function favoritarCafe(cafe) {
    const favoritos = lerFavoritos();

    const jaFavoritado = favoritos.some((favorito) =>
        favorito.recipe_name === cafe.recipe_name
    );

    if (!jaFavoritado) {
        favoritos.push(cafe);
        localStorage.setItem("favoritos", JSON.stringify(favoritos));
    }
}

function removerFavorito(cafe) {
    const favoritos = lerFavoritos().filter((favorito) =>
        favorito.recipe_name !== cafe.recipe_name
    );

    localStorage.setItem("favoritos", JSON.stringify(favoritos));
}

function exibirCafes(cafes, exibirFavoritos = false) {
    const divPesquisa = document.querySelector(".resultado-pesquisa");

    divPesquisa.innerHTML = "";

    if (cafes.length === 0) {
        divPesquisa.innerHTML = "<p>Nenhum café encontrado.</p>";
        return;
    }

    cafes.forEach((cafe) => {
        const divCafe = document.createElement("div");
        divCafe.classList.add("cafe-pesquisado");

        divCafe.innerHTML = `
            <p class="nome-cafe">${cafe.recipe_name.charAt(0).toUpperCase() + cafe.recipe_name.slice(1)}</p>
            <p>Avaliação geral: <span>${cafe.average_rating}</span></p>
            <p>Método de preparo: <span>${cafe.brewing_method}</span></p>
            <p>Tipo de grão: <span>${cafe.bean_type}</span></p>
            <p>Equipamento usado: <span>${cafe.equipment_used}</span></p>
            <button class="favoritar">${exibirFavoritos ? "Remover" : "Favoritar"}</button>
        `;

        const botaoFavoritar = divCafe.querySelector(".favoritar");

        botaoFavoritar.addEventListener("click", () => {
            if (exibirFavoritos) {
                removerFavorito(cafe);
                exibirCafes(lerFavoritos(), true);
            } else {
                favoritarCafe(cafe);
                botaoFavoritar.textContent = "Favoritado";
            }
        });

        divPesquisa.appendChild(divCafe);
    });
}

const botaoPesquisa = document.querySelector(".botao-pesquisar");
const botaoFavoritos = document.querySelector(".botao-favoritos");

botaoPesquisa.addEventListener("click", async () => {
    const divPesquisa = document.querySelector(".resultado-pesquisa");
    const input = document.querySelector("input").value.trim().toLowerCase();

    divPesquisa.innerHTML = "";

    if (input.length < 3) {
        const avisoEntradaInvalida = document.createElement("div");
        avisoEntradaInvalida.classList.add("input-invalido");

        avisoEntradaInvalida.innerHTML = `
            <h3 class="titulo-aviso">Entrada Inválida</h3>
            <p class="texto-aviso">Por favor, insira pelo menos 3 caracteres para realizar a busca</p>
        `;

        divPesquisa.appendChild(avisoEntradaInvalida);
        return;
    }

    const resultadoPesquisa = await pesquisarCafes(input);
    exibirCafes(resultadoPesquisa);
});

botaoFavoritos.addEventListener("click", () => {
    exibirCafes(lerFavoritos(), true);
});