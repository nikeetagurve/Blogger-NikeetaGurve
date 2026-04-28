import React, { useEffect, useState } from 'react';
import { DataGrid } from '@mui/x-data-grid';
import { Box, Button, Typography, Dialog, DialogTitle, DialogContent, DialogActions, TextField } from '@mui/material';
import API from '../../api/axios';
import Swal from 'sweetalert2';

const Accounts = () => {
  const [users, setUsers] = useState([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ first_name: '', last_name: '', email: '', phone: '', password: '' });

  const fetchUsers = async () => {
    const res = await API.get('/users/getuser');
    setUsers(res.data.map((x, i) => ({ ...x, id: x._id, no: i + 1 })));
  };

  useEffect(() => { fetchUsers(); }, []);

  const handleSave = async () => {
    try {
      await API.post('/users/adduser', form);
      fetchUsers(); setOpen(false);
      setForm({ first_name: '', last_name: '', email: '', phone: '', password: '' });
      Swal.fire('Success', 'User added!', 'success');
    } catch (err) { Swal.fire('Error', err.message, 'error'); }
  };

  const handleDelete = (id) => {
    Swal.fire({ title: 'Delete user?', icon: 'warning', showCancelButton: true, confirmButtonColor: '#d33' })
      .then(r => { if (r.isConfirmed) API.delete(`/users/deleteuser/${id}`).then(fetchUsers); });
  };

  const columns = [
    { field: 'no', headerName: 'No', width: 60 },
    { field: 'first_name', headerName: 'First Name', width: 130 },
    { field: 'last_name', headerName: 'Last Name', width: 130 },
    { field: 'email', headerName: 'Email', width: 200 },
    { field: 'phone', headerName: 'Phone', width: 130 },
    { field: 'status', headerName: 'Status', width: 100 },
    { field: 'actions', headerName: 'Actions', width: 130, renderCell: (p) => (
      <Button size="small" variant="contained" color="error" onClick={() => handleDelete(p.row._id)}>DELETE</Button>
    )}
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" align="center" gutterBottom>Accounts</Typography>
      <Box sx={{ mb: 2, display: 'flex', justifyContent: 'center' }}>
        <Button variant="outlined" onClick={() => setOpen(true)}>ADD USER</Button>
      </Box>
      <DataGrid rows={users} columns={columns} pageSize={10} autoHeight />

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth>
        <DialogTitle>Add User</DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 2 }}>
          <TextField label="First Name" value={form.first_name} onChange={e => setForm({ ...form, first_name: e.target.value })} fullWidth />
          <TextField label="Last Name" value={form.last_name} onChange={e => setForm({ ...form, last_name: e.target.value })} fullWidth />
          <TextField label="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} fullWidth />
          <TextField label="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} fullWidth />
          <TextField label="Password" type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} fullWidth />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={handleSave} variant="contained">Save</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Accounts;
