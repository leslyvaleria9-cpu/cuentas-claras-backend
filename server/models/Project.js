import mongoose from 'mongoose';

const participantSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  amountPaid: { type: Number, default: 0, min: 0 },
}, { _id: true, timestamps: false });

const projectSchema = new mongoose.Schema({
  name: { type: String, default: 'Cuentas Claras' },
  totalGoal: { type: Number, required: true, default: 50000, min: 0 },
  participants: [participantSchema],
  // 🔽 AGREGA ESTA PROPIEDAD AQUÍ 🔽
  codigo: { type: String, required: true, unique: true }
}, { timestamps: true });

export default mongoose.model('Project', projectSchema);