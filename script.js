
async function lerCafesAPI() {
    // realiza a leitura de todos os cafes disponíveis via API
    try {
        const retornoAPICafes = await fetch("https://databasesample.com/mock/coffee-recipe-app/coffee_recipes");

        if (!retornoAPICafes.ok) {
            throw new Error("Erro na requisição");
        }

        const dadosCafesAPI = await retornoAPICafes.json();
        console.log("Dados coletados da API")
        console.log(dadosCafesAPI)
        return dadosCafesAPI; 
    } catch (erro) {
        console.error("Falha ao buscar dados:", erro);
        return [];
    }
}

 
async function pesquisarCafes(input) {
    // recebe os valores da função lerCafesAPI() e filtra os valores de acordo com o que foi colocado no input
    const dadosCafeAPI = await lerCafesAPI();
    const resultados = dadosCafeAPI.filter((cafe) =>
        cafe.recipe_name.toLowerCase().includes(input)
    );

    console.log(resultados);
    return resultados;
}




// ================ Listeners ================ 

const botaoPesquisa = document.querySelector(".botao-pesquisar");
const botaoFavoritos = document.querySelector(".botao-favoritos")

// listener do botão de pesquisar
botaoPesquisa.addEventListener("click", async () => {
    const divPesquisa = document.querySelector(".resultado-pesquisa")
    const input = document.querySelector("input").value.trim().toLowerCase();
    const mensagemInputInvalido = document.querySelector(".input-invalido");

    if (input.length < 3) {
        if (!mensagemInputInvalido) {
            const avisoEntradaInvalida = document.createElement("div");
            avisoEntradaInvalida.classList.add("input-invalido");
            avisoEntradaInvalida.innerHTML = `
                <h3 class="titulo-aviso">Entrada Inválida</h3>
                <p class="texto-aviso">Por favor, insira pelo menos 3 caracteres para realizar a busca</p>
            `;
            divPesquisa.appendChild(avisoEntradaInvalida);
        };
    }
    else {
        if(mensagemInputInvalido) {mensagemInputInvalido.remove()};

        const resultadoPesquisa = await pesquisarCafes(input);
        resultadoPesquisa.forEach((cafe) => {
            const divCafe = document.createElement("div");
            divCafe.classList.add("cafe-pesquisado");
            divCafe.innerHTML = `
                <p class="nome-cafe">${cafe.recipe_name.charAt(0).toUpperCase() + cafe.recipe_name.slice(1)}</p>
                <p>Avaliação geral: <span>${cafe.average_rating}</span></p>
                <p>Método de preparo: <span>${cafe.brewing_method}</span></p>
                <p>Tipo de grão: <span>${cafe.bean_type}</span></p>
                <p>Equipamento usado: <span>${cafe.equipment_used}</span></p>
                <button class="favoritar">Favoritar</p>
            `
            divPesquisa.appendChild(divCafe)
        });
    }
})


// listener do botão de favoritos
botaoFavoritos.addEventListener("click", async () => {


})