const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/pedix_db")
  .then(() => console.log("✅ MongoDB conectado com sucesso!"))
  .catch((err) => {
    console.log("❌ Erro ao conectar no MongoDB");
    console.log(err);
  });

const pedidoSchema = new mongoose.Schema({}, { strict: false });

const Pedido = mongoose.model("Pedido", pedidoSchema, "pedidos");


// ===============================
// LISTAR + BUSCAR
// ===============================

app.get("/", async (req, res) => {

  try {

    const busca = req.query.busca || "";

    let filtro = {};

    if (busca) {

      filtro = {
        $or: [

          {
            "cliente.nome": {
              $regex: busca,
              $options: "i"
            }
          },

          {
            status: {
              $regex: busca,
              $options: "i"
            }
          },

          {
            "itens.itemCardapio.nome": {
              $regex: busca,
              $options: "i"
            }
          },

          {
            "garcom.nome": {
              $regex: busca,
              $options: "i"
            }
          }

        ]
      };

    }

    const pedidos = await Pedido.find(filtro);

    const totalPedidos = await Pedido.countDocuments();

    res.render("index", {
      pedidos,
      busca,
      totalPedidos
    });

  } catch (error) {

    console.log("❌ Erro ao listar pedidos");
    console.log(error);

    res.send("Erro ao carregar pedidos.");

  }

});


// ===============================
// TELA DE CADASTRO
// ===============================

app.get("/novo", (req, res) => {

  res.render("create");

});


// ===============================
// CREATE
// ===============================

app.post("/novo", async (req, res) => {

  try {

    await Pedido.create({

      idPedido: Number(req.body.pedidoId),

      status: req.body.status,

      observacao: req.body.observacao,

      formaPagamento: req.body.formaPagamento,

      total: Number(req.body.total),

      taxaServico: Number(req.body.taxaServico || 0),

      dataHora: new Date(),

      cliente: {
        nome: req.body.clienteNome,
        telefone: req.body.clienteTelefone
      },

      garcom: {
        nome: "Garçom Interface Web"
      },

      mesa: {
        numero: 99,
        status: "OCUPADA",
        qrCode: "QR-MESA-099"
      },

      comanda: {
        status: "ABERTA",
        valorTotal: Number(req.body.total),
        tipoPedido: "LOCAL",
        chamadoGarcom: false
      },

      itens: [
        {
          quantidade: Number(req.body.quantidade),

          precoUnitario: Number(req.body.precoUnitario),

          subtotal:
            Number(req.body.quantidade) *
            Number(req.body.precoUnitario),

          itemCardapio: {

            nome: req.body.itemNome,

            descricao: "Item cadastrado pela interface MongoDB",

            categoria: {
              nome: "PRATO",
              descricao: "Categoria criada pela interface",
              ativo: true
            },

            preco: Number(req.body.precoUnitario),

            disponivel: true

          }

        }
      ],

      avaliacao: {
        nomeCliente: req.body.clienteNome,
        nota: 5,
        comentario: "Pedido cadastrado pela interface."
      },

      historicoStatus: [
        {
          statusAnterior: "CRIADO",

          statusNovo: req.body.status,

          descricao:
            "Pedido criado pela interface CRUD MongoDB.",

          dataRegistro: new Date(),

          usuario: "interface-web"
        }
      ],

      relatorio: {

        tipo: "GERAL",

        titulo: "Pedido criado pela interface",

        descricao:
          "Registro criado para demonstração CRUD NoSQL.",

        valorTotal: Number(req.body.total),

        quantidade: Number(req.body.quantidade),

        responsavel: "admin"

      }

    });

    console.log("✅ Pedido cadastrado com sucesso!");

    res.redirect("/");

  } catch (error) {

    console.log("❌ Erro ao cadastrar pedido");

    console.log(error);

    res.send("Erro ao cadastrar pedido.");

  }

});


// ===============================
// VISUALIZAR PEDIDO
// ===============================

app.get("/visualizar/:id", async (req, res) => {

  try {

    const pedido = await Pedido.findById(req.params.id);

    if (!pedido) {

      return res.send("Pedido não encontrado.");

    }

    res.render("show", { pedido });

  } catch (error) {

    console.log("❌ Erro ao visualizar pedido");

    console.log(error);

    res.send("Erro ao visualizar pedido.");

  }

});


// ===============================
// TELA DE EDIÇÃO
// ===============================

app.get("/editar/:id", async (req, res) => {

  try {

    const pedido = await Pedido.findById(req.params.id);

    res.render("edit", { pedido });

  } catch (error) {

    console.log("❌ Erro ao carregar edição");

    console.log(error);

    res.send("Erro ao carregar edição.");

  }

});


// ===============================
// UPDATE
// ===============================

app.post("/editar/:id", async (req, res) => {

  try {

    await Pedido.findByIdAndUpdate(req.params.id, {

      "cliente.nome": req.body.clienteNome,

      status: req.body.status,

      formaPagamento: req.body.formaPagamento,

      total: Number(req.body.total),

      observacao: req.body.observacao

    });

    console.log("✅ Pedido atualizado com sucesso!");

    res.redirect("/");

  } catch (error) {

    console.log("❌ Erro ao atualizar pedido");

    console.log(error);

    res.send("Erro ao atualizar pedido.");

  }

});


// ===============================
// DELETE
// ===============================

app.post("/excluir/:id", async (req, res) => {

  try {

    await Pedido.findByIdAndDelete(req.params.id);

    console.log("✅ Pedido removido com sucesso!");

    res.redirect("/");

  } catch (error) {

    console.log("❌ Erro ao excluir pedido");

    console.log(error);

    res.send("Erro ao excluir pedido.");

  }

});


// ===============================
// START SERVER
// ===============================

app.listen(3000, () => {

  console.log("🚀 Interface rodando em:");

  console.log("http://localhost:3000");

});