// Array para armazenar os amigos
let amigos = [];

// Função para adicionar amigo
function adicionarAmigo() {
  let input = document.getElementById("amigo");
  let nome = input.value.trim();

  // Validação
  if (nome === "") {
    alert("Por favor, insira um nome.");
    return;
  }

  // Adiciona no array
  amigos.push(nome);

  // Atualiza a lista exibida
  atualizarLista();

  // Limpa o campo
  input.value = "";
}

// Função para atualizar a lista na tela
function atualizarLista() {
  let lista = document.getElementById("listaAmigos");
  lista.innerHTML = ""; // limpa antes de recriar

  for (let i = 0; i < amigos.length; i++) {
    let item = document.createElement("li");
    item.textContent = amigos[i];
    lista.appendChild(item);
  }
}

// Função para sortear amigo
function sortearAmigo() {
  if (amigos.length === 0) {
    alert("A lista de amigos está vazia!");
    return;
  }

  let indiceSorteado = Math.floor(Math.random() * amigos.length);
  let amigoSorteado = amigos[indiceSorteado];

  // Exibe o resultado dentro do <ul id="resultado">
  let resultado = document.getElementById("resultado");
  resultado.innerHTML = ""; // limpa resultado anterior

  let item = document.createElement("li");
  item.innerHTML = `🎉 O amigo secreto sorteado foi: <strong>${amigoSorteado}</strong> 🎁`;
  resultado.appendChild(item);
}
