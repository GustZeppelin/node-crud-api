import mongoose from 'mongoose';

const vendaMensalSchema = new mongoose.Schema({
  mes: { type: Number, required: true },
  valorVendido: { type: Number, required: true }
});

export default mongoose.model('VendaMensal', vendaMensalSchema);