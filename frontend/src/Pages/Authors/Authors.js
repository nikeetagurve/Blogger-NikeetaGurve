import React, { useEffect, useState } from 'react';
import { DataGrid } from '@mui/x-data-grid';
import { Box, Button, Typography, Dialog, DialogTitle, DialogContent, DialogActions, TextField } from '@mui/material';
import API from '../../api/axios';
import Swal from 'sweetalert2';

const Authors = () => {
  const [authors, setAuthors] = useState([]);
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({ first_name: '', last_name: '', email: '', phone: '' });

  const fetchAuthors = async () => {
    const res = await API.get('/author/authlist');
    setAuthors(res.data.map((x, i) => ({ ...x, id: x._id, no: i + 1 })));
  };

  useEffect(() => { fetchAuthors(); }, []);

  const handleSave = async () => {
    try {
      if (editId) await API.put(`/author/updateauth/${editId}`, form);
      else await API.post('/author/addauth', form);
      fetchAuthors(); setOpen(false); setEditId(null);
      setForm({ first_name: '', last_name: '', email: '', phone: '' });
      Swal.fire('Success', editId ? 'Author updated!' : 'Author added!', 'success');
    } catch (err) { Swal.fire('Error', err.message, 'error'); }
  };

  const handleDelete = (id) => {
    Swal.fire({ title: 'Delete author?', icon: 'warning', showCancelButton: true, confirmButtonColor: '#d33' })
      .then(r => { if (r.isConfirmed) API.delete(`/author/deleteauth/${id}`).then(fetchAuthors); });
  };

  const handleEdit = (row) => {
    setForm({ first_name: row.first_name, last_name: row.last_name, email: row.email, phone: row.phone });
    setEditId(row._id); setOpen(true);
  };

  const columns = [
    { field: 'no', headerName: 'ID', width: 60 },
    { field: 'first_name', headerName: 'First Name', width: 130 },
    { field: 'last_name', headerName: 'Last Name', width: 130 },
    { field: 'email', headerName: 'Email', width: 200 },
    { field: 'phone', headerName: 'Phone', width: 130 },
    { field: 'status', headerName: 'Status', width: 100 },
    { field: 'created', headerName: 'Created', width: 130, valueFormatter: p => new Date(p.value).toLocaleDateString() },
    { field: 'actions', headerName: 'Actions', width: 200, renderCell: (p) => (
      <Box><Button size="small" variant="contained" color="primary" sx={{ mr: 1 }} onClick={() => handleEdit(p.row)}>UPDATE</Button>
      <Button size="small" variant="contained" color="error" onClick={() => handleDelete(p.row._id)}>DELETE</Button></Box>
    )}
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" align="center" gutterBottom>Author</Typography>
      <Box sx={{ mb: 2, display: 'flex', justifyContent: 'center' }}>
        <Button variant="outlined" onClick={() => { setEditId(null); setForm({ first_name: '', last_name: '', email: '', phone: '' }); setOpen(true); }}>ADD</Button>
      </Box>
      <DataGrid rows={authors} columns={columns} pageSize={10} autoHeight />

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth>
        <DialogTitle>{editId ? 'Update Author' : 'Add Author'}</DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 2 }}>
          <TextField label="First Name" value={form.first_name} onChange={e => setForm({ ...form, first_name: e.target.value })} fullWidth />
          <TextField label="Last Name" value={form.last_name} onChange={e => setForm({ ...form, last_name: e.target.value })} fullWidth />
          <TextField label="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} fullWidth />
          <TextField label="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} fullWidth />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={handleSave} variant="contained">Save</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Authors;
