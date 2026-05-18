use("pedix_db");

db.pedidos.deleteMany({});

db.pedidos.insertMany([
  {
    idPedido: 1,
    status: "EM_PREPARO",
    observacao: "Sem cebola.",
    total: 35,
    dataHora: new Date(),

    cliente: {
      idCliente: 1,
      nome: "Maria Silva",
      telefone: "11999990001",
      email: "maria@pedix.com"
    },

    garcom: {
      idGarcom: 1,
      nome: "Garcom 01",
      turno: "MANHA",
      telefone: "11888880001",
      email: "garcom01@pedix.com"
    },

    mesa: {
      idMesa: 1,
      numero: 1,
      status: "OCUPADA",
      qrCode: "QR-MESA-001"
    },

    comanda: {
      idComanda: 1001,
      status: "ABERTA",
      valorTotal: 35,
      tipoPedido: "LOCAL",
      chamadoGarcom: false
    },

    itens: [
      {
        idItemPedido: 1,
        quantidade: 1,
        precoUnitario: 35,
        subtotal: 35,

        itemCardapio: {
          idItemCardapio: 1,
          nome: "Pizza Calabresa",
          descricao: "Pizza com molho de tomate, mussarela e calabresa.",
          categoria: {
            idCategoria: 1,
            nome: "PRATO",
            descricao: "Pratos principais",
            ativo: true
          },
          preco: 35,
          disponivel: true,
          imagemUrl: null
        }
      }
    ],

    avaliacao: {
      idAvaliacao: 1,
      nomeCliente: "Maria Silva",
      nota: 5,
      comentario: "Pizza excelente!",
      dataAvaliacao: new Date()
    },

    historicoStatus: [
      {
        idHistorico: 1,
        statusAnterior: "CRIADO",
        statusNovo: "EM_PREPARO",
        descricao: "Pedido enviado para cozinha.",
        dataRegistro: new Date(),
        usuario: "garcom"
      }
    ],

    relatorio: {
      tipo: "VENDAS",
      titulo: "Relatório diário de vendas",
      descricao: "Resumo das vendas do dia.",
      valorTotal: 35,
      quantidade: 1,
      responsavel: "admin"
    }
  },

  {
    idPedido: 2,
    status: "PRONTO",
    observacao: "Um com gelo, outro sem.",
    total: 17,
    dataHora: new Date(),

    cliente: {
      idCliente: 2,
      nome: "Joao Pereira",
      telefone: "11999990002",
      email: "joao@pedix.com"
    },

    garcom: {
      idGarcom: 2,
      nome: "Garcom 02",
      turno: "TARDE",
      telefone: "11888880002",
      email: "garcom02@pedix.com"
    },

    mesa: {
      idMesa: 2,
      numero: 2,
      status: "OCUPADA",
      qrCode: "QR-MESA-002"
    },

    comanda: {
      idComanda: 1002,
      status: "EM_ANDAMENTO",
      valorTotal: 17,
      tipoPedido: "LOCAL",
      chamadoGarcom: true
    },

    itens: [
      {
        idItemPedido: 2,
        quantidade: 2,
        precoUnitario: 8.5,
        subtotal: 17,

        itemCardapio: {
          idItemCardapio: 2,
          nome: "Refrigerante Cola 350ml",
          descricao: "Bebida gaseificada gelada.",
          categoria: {
            idCategoria: 2,
            nome: "BEBIDA",
            descricao: "Bebidas em geral",
            ativo: true
          },
          preco: 8.5,
          disponivel: true,
          imagemUrl: null
        }
      }
    ],

    avaliacao: {
      idAvaliacao: 2,
      nomeCliente: "Joao Pereira",
      nota: 4,
      comentario: "Bebida bem gelada.",
      dataAvaliacao: new Date()
    },

    historicoStatus: [
      {
        idHistorico: 2,
        statusAnterior: "EM_PREPARO",
        statusNovo: "PRONTO",
        descricao: "Pedido finalizado pela cozinha.",
        dataRegistro: new Date(),
        usuario: "cozinha"
      }
    ],

    relatorio: {
      tipo: "PEDIDOS",
      titulo: "Pedidos prontos",
      descricao: "Controle de pedidos liberados pela cozinha.",
      valorTotal: 17,
      quantidade: 1,
      responsavel: "admin"
    }
  }
]);