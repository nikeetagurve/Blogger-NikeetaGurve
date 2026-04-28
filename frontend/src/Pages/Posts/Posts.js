import React, { useEffect, useState } from 'react';
import { DataGrid } from '@mui/x-data-grid';
import { Box, Button, Typography, Dialog, DialogTitle, DialogContent, DialogActions, TextField, MenuItem } from '@mui/material';
import API from '../../api/axios';
import Swal from 'sweetalert2';

const Posts = () => {
  const [posts, setPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [authors, setAuthors] = useState([]);
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({ title: '', description: '', status: 'active', cat_id: '', auth_id: '' });

  const fetchAll = async () => {
    const [p, c, a] = await Promise.all([API.get('/post/posts'), API.get('/category/catlist'), API.get('/author/authlist')]);
    setPosts(p.data.map((x, i) => ({ ...x, id: x._id, no: i + 1 })));
    setCategories(c.data);
    setAuthors(a.data);
  };

  useEffect(() => { fetchAll(); }, []);

  const handleSave = async () => {
    try {
      if (editId) await API.put(`/post/updatepost/${editId}`, form);
      else await API.post('/post/addpost', form);
      fetchAll(); setOpen(false); setEditId(null);
      setForm({ title: '', description: '', status: 'active', cat_id: '', auth_id: '' });
      Swal.fire('Success', editId ? 'Post updated!' : 'Post added!', 'success');
    } catch (err) { Swal.fire('Error', err.message, 'error'); }
  };

  const handleDelete = (id) => {
    Swal.fire({ title: 'Delete post?', icon: 'warning', showCancelButton: true, confirmButtonColor: '#d33' })
      .then(r => { if (r.isConfirmed) API.delete(`/post/deletepost/${id}`).then(fetchAll); });
  };

  const handleEdit = (row) => {
    setForm({ title: row.title, description: row.description, status: row.status, cat_id: row.cat_id?._id || row.cat_id || '', auth_id: row.auth_id?._id || row.auth_id || '' });
    setEditId(row._id); setOpen(true);
  };

  const columns = [
    { field: 'no', headerName: 'No', width: 60 },
    { field: 'title', headerName: 'Title', width: 200 },
    { field: 'description', headerName: 'Description', width: 250 },
    { field: 'status', headerName: 'Status', width: 100 },
    { field: 'actions', headerName: 'Actions', width: 200, renderCell: (p) => (
      <Box><Button size="small" variant="contained" color="primary" sx={{ mr: 1 }} onClick={() => handleEdit(p.row)}>UPDATE</Button>
      <Button size="small" variant="contained" color="error" onClick={() => handleDelete(p.row._id)}>DELETE</Button></Box>
    )}
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" align="center" gutterBottom>Posts</Typography>
      <Box sx={{ mb: 2, display: 'flex', justifyContent: 'center' }}>
        <Button variant="outlined" onClick={() => { setEditId(null); setForm({ title: '', description: '', status: 'active', cat_id: '', auth_id: '' }); setOpen(true); }}>ADD</Button>
      </Box>
      <DataGrid rows={posts} columns={columns} pageSize={10} autoHeight />

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth>
        <DialogTitle>{editId ? 'Update Post' : 'Add Post'}</DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 2 }}>
          <TextField label="Title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} fullWidth />
          <TextField label="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} fullWidth multiline rows={3} />
          <TextField select label="Status" value={form.status} onChange={e => setForm({ ...form, status: e.target.value })} fullWidth>
            {['active','inactive','published','draft'].map(s => <MenuItem key={s} value={s}>{s}</MenuItem>)}
          </TextField>
          <TextField select label="Category" value={form.cat_id} onChange={e => setForm({ ...form, cat_id: e.target.value })} fullWidth>
            {categories.map(c => <MenuItem key={c._id} value={c._id}>{c.cat_name}</MenuItem>)}
          </TextField>
          <TextField select label="Author" value={form.auth_id} onChange={e => setForm({ ...form, auth_id: e.target.value })} fullWidth>
            {authors.map(a => <MenuItem key={a._id} value={a._id}>{a.first_name} {a.last_name}</MenuItem>)}
          </TextField>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={handleSave} variant="contained">Save</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Posts;
