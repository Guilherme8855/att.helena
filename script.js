
function carregarPedidos() {
  const tabela = document.getElementById("tabelaPedidos");
  if (!tabela) return;

  let pedidos = JSON.parse(localStorage.getItem("pedidos")) || [];
  tabela.innerHTML = `
    <tr>
      <th>Mesa</th>
      <th>Prato</th>
      <th>Quantidade</th>
      <th>Ações</th>
    </tr>
  `;

  pedidos.forEach((p, index) => {
    let linha = `
      <tr>
        <td>${p.mesa}</td>
        <td>${p.prato}</td>
        <td>${p.quantidade}</td>
        <td>
          <button class="acao-btn editar" onclick="editarPedido(${index})"> Editar</button>
          <button class="acao-btn excluir" onclick="excluirPedido(${index})"> Excluir</button>
        </td>
      </tr>
    `;
    tabela.innerHTML += linha;
  });
}


function salvarPedido() {
  const mesa = document.getElementById("mesa").value;
  const prato = document.getElementById("prato").value;
  const quantidade = document.getElementById("quantidade").value;
  const idEdicao = document.getElementById("idEdicao").value;

  if (mesa && prato && quantidade) {
    let pedidos = JSON.parse(localStorage.getItem("pedidos")) || [];

    if (idEdicao !== "") {
      
      pedidos[idEdicao] = { mesa, prato, quantidade };
      localStorage.setItem("pedidos", JSON.stringify(pedidos));
      alert(" Pedido atualizado com sucesso!");
      document.getElementById("idEdicao").value = "";
    } else {
      
      pedidos.push({ mesa, prato, quantidade });
      localStorage.setItem("pedidos", JSON.stringify(pedidos));
      alert(" Pedido salvo com sucesso!");
    }

    document.getElementById("pedidoForm").reset();
    carregarPedidos();
  } else {
    alert(" Preencha todos os campos!");
  }
}


function editarPedido(index) {
  let pedidos = JSON.parse(localStorage.getItem("pedidos")) || [];
  const pedido = pedidos[index];

  document.getElementById("mesa").value = pedido.mesa;
  document.getElementById("prato").value = pedido.prato;
  document.getElementById("quantidade").value = pedido.quantidade;
  document.getElementById("idEdicao").value = index;
}

function excluirPedido(index) {
  if (confirm(" Deseja realmente excluir este pedido?")) {
    let pedidos = JSON.parse(localStorage.getItem("pedidos")) || [];
    pedidos.splice(index, 1);
    localStorage.setItem("pedidos", JSON.stringify(pedidos));
    carregarPedidos();
  }
}

if (document.getElementById("listaMesas")) {
  let pedidos = JSON.parse(localStorage.getItem("pedidos")) || [];
  let container = document.getElementById("listaMesas");
  if (pedidos.length === 0) {
    container.innerHTML = "<p>Nenhum pedido registrado.</p>";
  } else {
    pedidos.forEach(p => {
      container.innerHTML += `<div class="mesa"><b>Mesa ${p.mesa}</b><br>${p.quantidade}x ${p.prato}</div>`;
    });
  }
}

if (document.getElementById("totalPedidos")) {
  let pedidos = JSON.parse(localStorage.getItem("pedidos")) || [];
  document.getElementById("totalPedidos").textContent = pedidos.length;
}
document.addEventListener("DOMContentLoaded", carregarPedidos);