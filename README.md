## 🍽️ Pedix MongoDB Interface

### 🎯 Objetivo

O projeto Pedix MongoDB Interface foi desenvolvido com o objetivo de demonstrar a utilização prática de banco de dados NoSQL utilizando MongoDB no contexto do sistema Pedix, uma plataforma de gerenciamento operacional para restaurantes.

A aplicação permite realizar operações CRUD (Create, Read, Update e Delete) sobre documentos JSON/BSON relacionados aos pedidos do restaurante, além de disponibilizar funcionalidades de consulta e visualização de dados através de uma interface web integrada.


### 🛠️ Tecnologias Utilizadas

```
💻 Node.js
⚡ Express.js
🍃 MongoDB
🧭 MongoDB Compass
🔗 Mongoose
🎨 EJS
🌐 HTML5
🎯 CSS3
🔀 Git
🐙 GitHub
🖥️ Visual Studio Code
```


### 🚀 Como Executar

```
1️⃣ Clonar o repositório:
git clone https://github.com/alanerochaa/pedix-mongodb-interface.git

```

```
2️⃣ Acessar a pasta do projeto:

cd pedix-mongodb-interface
```

```
3️⃣ Instalar as dependências:

npm install
```

```
4️⃣ Garantir que o MongoDB esteja em execução localmente:

mongodb://localhost:27017
```

```
5️⃣ Executar a aplicação:

node server.js
```

```
6️⃣ Acessar no navegador:

http://localhost:3000

```


### ⚙️ Funcionalidades

✅ Visualização de pedidos cadastrados no MongoDB

🔍 Busca de documentos por:
- Cliente
- Status
- Garçom
- Item do cardápio

```
➕ Cadastro de novos pedidos
✏️ Atualização de pedidos existentes
🗑️ Exclusão de pedidos
```
```
🔗 Integração entre interface web e MongoDB
📄 Manipulação de documentos JSON/BSON
📦 Exportação de dataset da collection pedidos
```


### 🧱 Estrutura da Collection pedidos

```
A collection pedidos foi modelada utilizando documentos JSON/BSON compostos por múltiplos objetos e arrays aninhados.

📌 Principais atributos:
- idPedido
- status
- observacao
- total
- dataHora

📂 Objetos embutidos:
- cliente
- garcom
- mesa
- comanda
- avaliacao
- relatorio

📑 Arrays:
- itens
- historicoStatus

🗂️ Exemplo de estrutura:

pedido
 ├── cliente
 ├── garcom
 ├── mesa
 ├── comanda
 ├── itens[]
 ├── avaliacao
 ├── historicoStatus[]
 └── relatorio

```

## 📤 Dataset Exportado

O dataset exportado foi gerado diretamente pelo MongoDB Compass no formato JSON.

📂 Dataset disponível em:

[📂 Acessar dataset exportado](./dataset/pedidos_dataset.json)

📌 O arquivo contém:
- 10 documentos JSON/BSON
- Estrutura completa da collection `pedidos`
- Objetos aninhados
- Arrays
- Informações operacionais do sistema Pedix
- Dados utilizados para testes da interface CRUD

---


## 🎥 Demonstração em Vídeo

📺 Assista à demonstração completa do projeto:

[▶️ Clique aqui para assistir ao vídeo](LINK_DO_VIDEO)

---

<div align="center">

## 👩‍💻 Desenvolvido por CodeGirls 🚀

Projeto acadêmico desenvolvido com foco em modelagem NoSQL, integração MongoDB e operações CRUD aplicadas ao sistema Pedix.

</div>