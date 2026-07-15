import { Router } from 'express';
import Project from '../models/Project.js';

const router = Router();

// 1. OBTENER PROYECTO POR CÓDIGO (Ej: GET /api/project/grupo-a)
router.get('/:codigo', async (req, res) => {
  try {
    const { codigo } = req.params;
    let project = await Project.findOne({ codigo: codigo });
    
    if (!project) {
      return res.status(404).json({ error: 'Proyecto no encontrado' });
    }
    
    res.json(project);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2. ACTUALIZAR META TOTAL (Ej: PUT /api/project/grupo-a)
router.put('/:codigo', async (req, res) => {
  try {
    const { codigo } = req.params;
    const { totalGoal } = req.body;
    
    let project = await Project.findOne({ codigo: codigo });
    if (!project) {
      return res.status(404).json({ error: 'Proyecto no encontrado' });
    }

    project.totalGoal = totalGoal;
    await project.save();
    
    res.json(project);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3. AGREGAR PARTICIPANTE (Ej: POST /api/project/grupo-a/participants)
router.post('/:codigo/participants', async (req, res) => {
  try {
    const { codigo } = req.params;
    const { name, amountPaid } = req.body;
    
    let project = await Project.findOne({ codigo: codigo });
    if (!project) {
      return res.status(404).json({ error: 'Proyecto no encontrado' });
    }

    project.participants.push({ name, amountPaid: amountPaid || 0 });
    await project.save();
    
    res.json(project);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 4. EDITAR PARTICIPANTE (Ej: PUT /api/project/grupo-a/participants/:participantId)
router.put('/:codigo/participants/:participantId', async (req, res) => {
  try {
    const { codigo, participantId } = req.params;
    const { name, amountPaid } = req.body;
    
    const project = await Project.findOne({ codigo: codigo });
    if (!project) return res.status(404).json({ error: 'Proyecto no encontrado' });

    const participant = project.participants.id(participantId);
    if (!participant) return res.status(404).json({ error: 'Participante no encontrado' });

    participant.name = name;
    participant.amountPaid = amountPaid;
    await project.save();
    
    res.json(project);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 5. BORRAR PARTICIPANTE (Ej: DELETE /api/project/grupo-a/participants/:participantId)
router.delete('/:codigo/participants/:participantId', async (req, res) => {
  try {
    const { codigo, participantId } = req.params;
    
    const project = await Project.findOne({ codigo: codigo });
    if (!project) return res.status(404).json({ error: 'Proyecto no encontrado' });

    project.participants.pull(participantId);
    await project.save();
    
    res.json(project);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;