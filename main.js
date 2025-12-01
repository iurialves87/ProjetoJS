// Implementar utilizando programação orientada a objetos (DESÁFIO!)

class Filme {
  constructor(nome, diretor, avaliacao, dataLancamento, duracao, emStreaming, linkPoster = "") {
    this.nome = nome;
    this.diretor = diretor;
    this.avaliacao = avaliacao;
    this.dataLancamento = dataLancamento;
    this.duracao = duracao;
    this.emStreaming = emStreaming;
    this.linkPoster = linkPoster;
  }
}

let listaFilmes = [];

// Etapa 1: CRUD dos dados

function cadastrarFilme() {
  const nome = prompt("Digite o nome do filme: ");
  const diretor = prompt("Digite o diretor: ");
  const avaliacao = parseFloat(prompt("Digite a avaliação (0 a 10): "));
  const dataLancamento = parseInt(prompt("Digite a data de lançamento: "));
  const duracao = parseInt(prompt("Digite a duração em minutos: "));
  const emStreaming = prompt("Está disponível em streaming? (s/n): ") === "s";
  const linkPoster = prompt("Digite o link do poster (opcional): ");

  const filme = new Filme(nome, diretor, avaliacao, dataLancamento, duracao, emStreaming, linkPoster);
  listaFilmes.push(filme);

  alert("Filme cadastrado com sucesso!");
  console.log("Filme cadastrado com sucesso!");
}

function acessarFilme(nomeProcurado) {
  const filme = listaFilmes.find(f => f.nome === nomeProcurado);
  if (filme) {
    alert(`\n Título: ${filme.nome} (${filme.dataLancamento}) \n Diretor: ${filme.diretor} \n Avaliação: ${filme.avaliacao}/10 \n Duração: ${filme.duracao} min \n Streaming: ${filme.emStreaming ? "Sim" : "Não"} \n Link do Poster ${filme.linkPoster} \n`);
    console.log("Filme encontrado:", filme);
  } else {
    alert("Filme não encontrado!");
    console.log("Filme não encontrado!");
  }
}

function atualizarFilme(nomeProcurado) {
  const filme = listaFilmes.find(f => f.nome === nomeProcurado);
  if (filme) {
    filme.diretor = prompt("Novo diretor: ") || filme.diretor;
    filme.avaliacao = parseFloat(prompt("Nova avaliação (0 a 10): ")) || filme.avaliacao;
    filme.dataLancamento = parseInt(prompt("Nova data de lançamento: ")) || filme.dataLancamento;
    filme.duracao = parseInt(prompt("Nova duração em minutos: ")) || filme.duracao;
    filme.emStreaming = prompt("Está disponível em streaming? (s/n): ") === "s";
    filme.linkPoster = prompt("Novo link do poster: ") || filme.linkPoster;

    alert("Filme atualizado com sucesso!")
    console.log("Filme atualizado com sucesso!");
  } else {
    alert("Filme não encontrado!");
    console.log("Filme não encontrado!");
  }
}

// Etapa 2: Obter dados usando funções de Alta Ordem

function excluirFilme(nomeProcurado) {
  listaFilmes = listaFilmes.filter(f => f.nome !== nomeProcurado);
  alert("Filme excluído!");
  console.log("Filme excluído!");
}

function listarFilmesAvaliacaoMaiorQue6() {
  return listaFilmes.filter(f => f.avaliacao > 6).map(f => f.nome);
}

function listarFilmesEmStreaming() {
  return listaFilmes.filter(f => f.emStreaming).map(f => f.nome);
}

function filmeComMaiorOuMenorDuracao(opcao) {
  if (listaFilmes.length === 0) {
    alert("A lista está vazia!");
    return;
  }

  const filme = listaFilmes.reduce((acc, atual) => {
    if (opcao === "maior") {
      return atual.duracao > acc.duracao ? atual : acc;
    } else {
      return atual.duracao < acc.duracao ? atual : acc;
    }
  });

  alert(`Filme com ${opcao === "maior" ? "maior" : "menor"} duração:\n\n` + `Título: ${filme.nome}\n` + `Diretor: ${filme.diretor}\n` + `Duração: ${filme.duracao} minutos`
  );
  console.log(
    `Filme com ${opcao === "maior" ? "maior" : "menor"} duração:`
  );
  console.log(`Título: ${filme.nome}`);
  console.log(`Diretor: ${filme.diretor}`);
  console.log(`Duração: ${filme.duracao} minutos`);
}

function mediaAvaliacoes() {
  if (listaFilmes.length === 0) return 0;
  const soma = listaFilmes.reduce((acc, f) => acc + f.avaliacao, 0);
  return soma / listaFilmes.length;
}

function filmesDisponiveis() {
  const filmes = listaFilmes.map(f => f.nome);
  return filmes;
}


// Etapa 3: Tratamento de exceções/Validação (está dentro da função menu())

console.log("Escolha uma opção: ")
console.log("1 - Cadastrar filme");
console.log("2 - Acessar filme");
console.log("3 - Atualizar filme");
console.log("4 - Excluir filme");
console.log("5 - Listar filmes com avaliação > 6");
console.log("6 - Listar filmes em streaming");
console.log("7 - Filme com maior/menor duração");
console.log("8 - Média das avaliações");
console.log("9 - Filmes disponíveis no catálogo");
console.log("0 - Sair");

function menu() {
  let opcao;
  do {
    opcao = prompt("Escolha uma opção: \n 1 - Cadastrar filme \n 2 - Acessar filme \n 3 - Atualizar filme \n 4 - Excluir filme \n 5 - Listar filmes com avaliação > 6 \n 6 - Listar filmes em streaming \n 7 - Filme com maior/menor duração \n 8 - Média das avaliações \n 9 - Filmes disponíveis no catálogo  \n 0 - Sair");

    try {
      switch (opcao) {
        case "1":
          cadastrarFilme();
          break;
        case "2":
          acessarFilme(prompt("Digite o nome do filme: "));
          break;
        case "3":
          atualizarFilme(prompt("Digite o nome do filme: "));
          break;
        case "4":
          excluirFilme(prompt("Digite o nome do filme: "));
          break;
        case "5":
          alert(listarFilmesAvaliacaoMaiorQue6());
          console.log("Filmes com avaliação > 6:", listarFilmesAvaliacaoMaiorQue6());
          break;
        case "6":
          alert(listarFilmesEmStreaming());
          console.log("Filmes em streaming:", listarFilmesEmStreaming());
          break;
        case "7":
          const escolha = prompt("Digite 'maior' ou 'menor': ");
          console.log(filmeComMaiorOuMenorDuracao(escolha));
          break;
        case "8":
          alert(mediaAvaliacoes());
          console.log("Média das avaliações:", mediaAvaliacoes().toFixed(2));
          break;
        case "9":
          alert(filmesDisponiveis());
          console.log("Filmes disponiveis no catálogo", filmesDisponiveis());
          break;
        case "0":
          alert("Até breve!!");
          console.log("Até breve!!");
          break;
        default:
          alert("Opção inválida!");
          console.log("Opção inválida!");
      }
    } catch (erro) {
      console.log("Ocorreu um erro:", erro.message);
    }
  } while (opcao !== "0");
}

menu();

for (let f of listaFilmes) {
    console.log(`Filme cadastrado: \n Título: ${f.nome} (${f.dataLancamento}) \n Diretor: ${f.diretor} \n Avaliação: ${f.avaliacao}/10 \n Duração: ${f.duracao} min \n Streaming: ${f.emStreaming ? "Sim" : "Não"} \n Link do Poster ${f.linkPoster} \n`);
}