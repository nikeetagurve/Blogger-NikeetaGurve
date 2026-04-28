import React, { useEffect, useState } from 'react';
import { DataGrid } from '@mui/x-data-grid';
import { Box, Button, Typography, Dialog, DialogTitle, DialogContent, DialogActions, TextField } from '@mui/material';
import API from '../../api/axios';
import Swal from 'sweetalert2';

const Categories = () => {
  const [cats, setCats] = useState([]);
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({ cat_name: '', cat_desc: '' });

  const fetchCats = async () => {
    const res = await API.get('/category/catlist');
    setCats(res.data.map((x, i) => ({ ...x, id: x._id, no: i + 1 })));
  };

  useEffect(() => { fetchCats(); }, []);

  const handleSave = async () => {
    try {
      if (editId) await API.put(`/category/updatecat/${editId}`, form);
      else await API.post('/category/addcat', form);
      fetchCats(); setOpen(false); setEditId(null);
      setForm({ cat_name: '', cat_desc: '' });
      Swal.fire('Success', editId ? 'Category updated!' : 'Category added!', 'success');
    } catch (err) { Swal.fire('Error', err.message, 'error'); }
  };

  const handleDelete = (id) => {
    Swal.fire({ title: 'Delete category?', icon: 'warning', showCancelButton: true, confirmButtonColor: '#d33' })
      .then(r => { if (r.isConfirmed) API.delete(`/category/deletecat/${id}`).then(fetchCats); });
  };

  const columns = [
    { field: 'no', headerName: 'No', width: 70 },
    { field: 'cat_name', headerName: 'Category Name', width: 200 },
    { field: 'cat_desc', headerName: 'Description', width: 250 },
    { field: 'status', headerName: 'Status', width: 100 },
    { field: 'created', headerName: 'Created', width: 130, valueFormatter: p => new Date(p.value).toLocaleDateString() },
    { field: 'actions', headerName: 'Actions', width: 200, renderCell: (p) => (
      <Box>
        <Button size="small" variant="contained" color="primary" sx={{ mr: 1 }}
          onClick={() => { setForm({ cat_name: p.row.cat_name, cat_desc: p.row.cat_desc }); setEditId(p.row._id); setOpen(true); }}>UPDATE</Button>
        <Button size="small" variant="contained" color="error" onClick={() => handleDelete(p.row._id)}>DELETE</Button>
      </Box>
    )}
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" align="center" gutterBottom>Categories</Typography>
      <Box sx={{ mb: 2, display: 'flex', justifyContent: 'center' }}>
        <Button variant="outlined" onClick={() => { setEditId(null); setForm({ cat_name: '', cat_desc: '' }); setOpen(true); }}>ADD</Button>
      </Box>
      <DataGrid rows={cats} columns={columns} pageSize={10} autoHeight />

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth>
        <DialogTitle>{editId ? 'Update Category' : 'Add Category'}</DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 2 }}>
          <TextField label="Category Name" value={form.cat_name} onChange={e => setForm({ ...form, cat_name: e.target.value })} fullWidth />
          <TextField label="Description" value={form.cat_desc} onChange={e => setForm({ ...form, cat_desc: e.target.value })} fullWidth multiline rows={2} />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={handleSave} variant="contained">Save</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Categories;
