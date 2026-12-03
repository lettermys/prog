// ===== DADOS DO SISTEMA (SIMULANDO O BANCO DE DADOS) =====

// Áreas de Atuação (Lista expandida com novas opções)
let areas = [
  { id: 1, nome: "Educacional (Escolas e Universidades)" },
  { id: 2, nome: "Saúde (Hospitais e Consultas)" },
  { id: 3, nome: "Jurídica (Tribunais e Audiências)" },
  { id: 4, nome: "Corporativa (Reuniões e Empresas)" },
  { id: 5, nome: "Cultural (Eventos, Teatros e Shows)" },
  { id: 6, nome: "Eventos e Congressos (Palestras e Feiras)" },
  { id: 7, nome: "Religiosa (Cultos, Missas e Cerimônias)" },
  { id: 8, nome: "Governamental (Órgãos Públicos e Atendimento)" },
  { id: 9, nome: "Esportiva (Competições e Treinamentos)" },
  { id: 10, nome: "Tecnologia (Workshops e Hackathons)" }
];

// Intérpretes cadastrados no sistema
let interpretes = [
  { id: 1, nome: "Carlos Souza", areaId: 1 },
  { id: 2, nome: "Mariana Lima", areaId: 2 },
  { id: 3, nome: "Roberto Alves", areaId: 3 },
  { id: 4, nome: "Juliana Mendes", areaId: 4 }
];

// Vetor global para armazenar as contratações feitas (simula o compartilhamento entre perfis)
let listaContratacoes = [];

// Objeto que guarda o estado do usuário logado no momento
let usuarioLogado = null; 


// ===== FUNÇÕES DE CONTROLE DE SESSÃO (LOGIN / LOGOUT) =====

// Realiza o login simulado com base na escolha do usuário
function fazerLogin() {
  let tipoPerfil = document.getElementById("tipo-perfil").value;
  let nomeInformado = document.getElementById("login-nome").value.trim();

  // Validação simples de campo vazio
  if (nomeInformado === "") {
    alert("Por favor, digite o seu nome para continuar.");
    return;
  }

  // Define o objeto da sessão atual
  usuarioLogado = {
    tipo: tipoPerfil,
    nome: nomeInformado,
    id: tipoPerfil === "interprete" ? 1 : 101 // ID fixo de exemplo para testes
  };

  // Atualiza as telas exibidas
  atualizarInterfaceLogin();
}

// Encerra a sessão atual
function fazerLogout() {
  usuarioLogado = null;
  document.getElementById("login-nome").value = "";
  atualizarInterfaceLogin();
}

// Gerencia qual painel HTML deve aparecer de acordo com quem está logado
function atualizarInterfaceLogin() {
  let telaLogin = document.getElementById("tela-login");
  let painelSurdo = document.getElementById("painel-surdo");
  let painelInterprete = document.getElementById("painel-interprete");
  let infoUsuario = document.getElementById("info-usuario");
  let textoUsuario = document.getElementById("texto-usuario-logado");

  if (!usuarioLogado) {
    // Se não há usuário logado, mostra apenas a tela de login
    telaLogin.classList.remove("escondido");
    painelSurdo.classList.add("escondido");
    painelInterprete.classList.add("escondido");
    infoUsuario.classList.add("escondido");
  } else {
    // Se há usuário logado, oculta o login e exibe o painel correspondente
    telaLogin.classList.add("escondido");
    infoUsuario.classList.remove("escondido");
    textoUsuario.innerText = "Logado como: " + usuarioLogado.nome + " (" + (usuarioLogado.tipo === "surdo" ? "Cliente" : "Intérprete") + ")";

    if (usuarioLogado.tipo === "surdo") {
      painelSurdo.classList.remove("escondido");
      painelInterprete.classList.add("escondido");
      carregarAreas(); // Preenche as opções de área para o cliente
    } else {
      painelSurdo.classList.add("escondido");
      painelInterprete.classList.remove("escondido");
      renderizarSolicitacoesInterprete(); // Atualiza a lista de chamados do intérprete
    }
  }
}


// ===== FUNÇÕES DA PESSOA SURDA (CLIENTE) =====

// Preenche o <select> de áreas
function carregarAreas() {
  let selectArea = document.getElementById("area");
  selectArea.innerHTML = "";
  for (let i = 0; i < areas.length; i++) {
    selectArea.innerHTML += '<option value="' + areas[i].id + '">' + areas[i].nome + '</option>';
  }
  atualizarSelectInterpretes();
}

// Atualiza os intérpretes com base na área escolhida
function atualizarSelectInterpretes() {
  let areaId = Number(document.getElementById("area").value);
  let selectInt = document.getElementById("interprete");
  selectInt.innerHTML = "";

  for (let i = 0; i < interpretes.length; i++) {
    if (interpretes[i].areaId === areaId) {
      selectInt.innerHTML += '<option value="' + interpretes[i].id + '">' + interpretes[i].nome + '</option>';
    }
  }
  
  // Caso não haja intérprete cadastrado especificamente para essa área, exibe uma opção genérica
  if (selectInt.innerHTML === "") {
    selectInt.innerHTML = '<option value="1">Carlos Souza (Geral)</option>';
  }
}

// Cria uma nova solicitação de contratação
function solicitarContratacao() {
  let telefone = document.getElementById("telefone").value.trim();
  let data = document.getElementById("data").value;
  let horario = document.getElementById("horario").value;
  let interpreteId = Number(document.getElementById("interprete").value);
  let resDiv = document.getElementById("resultado-surdo");

  // Validação de campos vazios
  if (telefone === "" || data === "" || horario === "") {
    resDiv.innerText = "Preencha todos os campos da solicitação.";
    resDiv.className = "erro";
    return;
  }

  // Descobre o nome do intérprete escolhido
  let nomeInterprete = "";
  for (let i = 0; i < interpretes.length; i++) {
    if (interpretes[i].id === interpreteId) {
      nomeInterprete = interpretes[i].nome;
    }
  }

  // Registra a nova contratação na lista global
  let novaContratacao = {
    id: Date.now(),
    clienteNome: usuarioLogado.nome,
    telefone: telefone,
    data: data,
    horario: horario,
    interpreteId: interpreteId,
    interpreteName: nomeInterprete,
    status: "Solicitada"
  };

  listaContratacoes.push(novaContratacao);

  resDiv.innerText = "Solicitação enviada com sucesso!";
  resDiv.className = "sucesso";
}


// ===== FUNÇÕES DO PAINEL DO INTÉRPRETE =====

// Mostra na tela do intérprete apenas as solicitações direcionadas a ele
function renderizarSolicitacoesInterprete() {
  let container = document.getElementById("lista-solicitacoes");
  container.innerHTML = "";

  let minhasSolicitacoes = [];
  for (let i = 0; i < listaContratacoes.length; i++) {
    if (listaContratacoes[i].interpreteId === usuarioLogado.id) {
      minhasSolicitacoes.push(listaContratacoes[i]);
    }
  }

  if (minhasSolicitacoes.length === 0) {
    container.innerHTML = "<p>Nenhuma solicitação recebida no momento.</p>";
    return;
  }

  for (let i = 0; i < minhasSolicitacoes.length; i++) {
    let s = minhasSolicitacoes[i];
    container.innerHTML += `
      <div class="card-solicitacao">
        <p><strong>Cliente:</strong> ${s.clienteNome} (${s.telefone})</p>
        <p><strong>Data/Hora:</strong> ${s.data} às ${s.horario}</p>
        <p><strong>Status atual:</strong> <strong>${s.status}</strong></p>
        <div class="botoes-acao">
          <button class="btn-aceitar" onclick="alterarStatusContratacao(${s.id}, 'Aceita')">Aceitar</button>
          <button class="btn-recusar" onclick="alterarStatusContratacao(${s.id}, 'Recusada')">Recusar</button>
        </div>
      </div>
    `;
  }
}

// Altera o status da contratação quando o intérprete clica em aceitar/recusar
function alterarStatusContratacao(idContratacao, novoStatus) {
  for (let i = 0; i < listaContratacoes.length; i++) {
    if (listaContratacoes[i].id === idContratacao) {
      listaContratacoes[i].status = novoStatus;
    }
  }
  renderizarSolicitacoesInterprete();
}


// ===== EVENTOS DA APLICAÇÃO =====

document.getElementById("btn-login").addEventListener("click", fazerLogin);
document.getElementById("btn-logout").addEventListener("click", fazerLogout);
document.getElementById("area").addEventListener("change", atualizarSelectInterpretes);
document.getElementById("btn-solicitar").addEventListener("click", solicitarContratacao);