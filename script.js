// Endereço da API usada no projeto: The Rick and Morty API
const API_URL = "https://rickandmortyapi.com/api/character";

// Elementos da página
const formulario = document.getElementById("formulario");
const campoNome = document.getElementById("nome");
const campoStatus = document.getElementById("status");
const mensagem = document.getElementById("mensagem");
const lista = document.getElementById("lista");
const botaoAnterior = document.getElementById("anterior");
const botaoProxima = document.getElementById("proxima");
const textoPagina = document.getElementById("pagina");

// Guarda a página atual e os filtros da última busca
let paginaAtual = 1;
let filtros = { name: "", status: "" };

// A API responde em inglês, então traduzimos o status
const traducaoStatus = {
  Alive: "Vivo",
  Dead: "Morto",
  unknown: "Desconhecido"
};

// Busca os personagens na API
async function buscarPersonagens() {
  mensagem.textContent = "Carregando...";
  lista.innerHTML = "";
  textoPagina.textContent = "";
  botaoAnterior.disabled = true;
  botaoProxima.disabled = true;

  // Monta os parâmetros da URL, ex: ?page=1&name=morty&status=alive
  const parametros = new URLSearchParams({ page: paginaAtual, ...filtros });

  try {
    // AQUI O CÓDIGO CHAMA A API
    const resposta = await fetch(`${API_URL}?${parametros}`);

    // A API devolve 404 quando nenhum personagem é encontrado
    if (resposta.status === 404) {
      mensagem.textContent = "Nenhum personagem encontrado.";
      return;
    }

    if (!resposta.ok) {
      throw new Error(`Erro ${resposta.status}`);
    }

    // Converte a resposta para um objeto JavaScript
    const dados = await resposta.json();

    mensagem.textContent = `${dados.info.count} personagens encontrados`;
    mostrarPersonagens(dados.results);

    textoPagina.textContent = `Página ${paginaAtual} de ${dados.info.pages}`;
    botaoAnterior.disabled = dados.info.prev === null;
    botaoProxima.disabled = dados.info.next === null;
  } catch (erro) {
    console.error(erro);
    mensagem.textContent = "Não foi possível acessar a API. Clique em Buscar para tentar de novo.";
  }
}

// Cria um cartão na tela para cada personagem
function mostrarPersonagens(personagens) {
  personagens.forEach((personagem) => {
    const cartao = document.createElement("article");

    const imagem = document.createElement("img");
    imagem.src = personagem.image;
    imagem.alt = personagem.name;

    const nome = document.createElement("h2");
    nome.textContent = personagem.name;

    const status = document.createElement("p");
    status.className = `status ${personagem.status.toLowerCase()}`;
    status.textContent = traducaoStatus[personagem.status];

    const especie = document.createElement("p");
    especie.textContent = `Espécie: ${personagem.species}`;

    const origem = document.createElement("p");
    origem.textContent = `Origem: ${personagem.origin.name}`;

    cartao.append(imagem, nome, status, especie, origem);
    lista.appendChild(cartao);
  });
}

// Quando o usuário clica em Buscar
formulario.addEventListener("submit", (evento) => {
  evento.preventDefault(); // impede a página de recarregar
  filtros = { name: campoNome.value.trim(), status: campoStatus.value };
  paginaAtual = 1;
  buscarPersonagens();
});

// Botões de paginação
botaoAnterior.addEventListener("click", () => {
  paginaAtual--;
  buscarPersonagens();
});

botaoProxima.addEventListener("click", () => {
  paginaAtual++;
  buscarPersonagens();
});

// Carrega a primeira página ao abrir o site
buscarPersonagens();