import { Router } from 'express';
import supabase from '../supabaseClient.js';

const router = Router();

// CREATE
router.post('/', async (req, res) => {
  const { name, description } = req.body;
  const { data, error } = await supabase
    .from('items')
    .insert([{ name, description }])
    .select();
  if (error) return res.status(400).json({ error: error.message });
  res.status(201).json(data[0]);
});

// READ ALL
router.get('/', async (req, res) => {
  const { data, error } = await supabase
    .from('items')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

// READ ONE
router.get('/:id', async (req, res) => {
  const { data, error } = await supabase
    .from('items')
    .select('*')
    .eq('id', req.params.id)
    .single();
  if (error) return res.status(404).json({ error: 'Item no encontrado' });
  res.json(data);
});

// UPDATE
router.put('/:id', async (req, res) => {
  const { name, description } = req.body;
  const { data, error } = await supabase
    .from('items')
    .update({ name, description })
    .eq('id', req.params.id)
    .select();
  if (error) return res.status(400).json({ error: error.message });
  if (data.length === 0) return res.status(404).json({ error: 'Item no encontrado' });
  res.json(data[0]);
});

// DELETE
router.delete('/:id', async (req, res) => {
  const { error } = await supabase
    .from('items')
    .delete()
    .eq('id', req.params.id);
  if (error) return res.status(400).json({ error: error.message });
  res.json({ message: 'Item eliminado correctamente' });
});

export default router;