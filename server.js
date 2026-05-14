// COLOCAR A STRING DE CONEXÃO DO MONGO DB NO ARQUIVO .ENV, NA CHAVE MONGO_URI!!!!!!!!!!
import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { setServers } from "node:dns/promises";
import VendaMensal from './VendaMensal.js';

setServers(["1.1.1.1", "8.8.8.8"]);

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

const connetDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
  }
};

connetDB();

app.post("/vendas", async (req, res) => {  // Rota para criar uma nova venda mensal
  try {
    const novaVendaMensal = await VendaMensal.create(req.body);
    res.json(novaVendaMensal);
  } catch (error) {
    res.json({ error: error });
  }
});

app.get("/vendas", async (req, res) => {  // Rota para obter todas as vendas mensais
  try {
    const vendasMensais = await VendaMensal.find();
    res.json(vendasMensais);
  } catch (error) {
    res.json({ error: error });
  }
});

app.put("/vendas/:id", async (req, res) => { // Rota para atualizar uma venda mensal existente
  try {
    const vendaMensalAtualizada = await VendaMensal.findByIdAndUpdate(req.params.id, req.body, {new: true});
    res.json(vendaMensalAtualizada);
  } catch (error) {
    res.json({ error: error });
  }
})

app.delete("/vendas/:id", async (req, res) => { // Rota para excluir uma venda mensal existente
  try {
    const vendaMensalExcluida = await VendaMensal.findByIdAndDelete(req.params.id);
    res.json(vendaMensalExcluida);
  } catch (error) {
    res.json({ error: error });
  }
})

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});