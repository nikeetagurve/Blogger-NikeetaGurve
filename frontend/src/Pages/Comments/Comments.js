import React, { useEffect, useState } from 'react';
import { DataGrid } from '@mui/x-data-grid';
import { Box, Button, Typography, Dialog, DialogTitle, DialogContent, DialogActions, TextField, MenuItem } from '@mui/material';
import API from '../../api/axios';
import Swal from 'sweetalert2';

const Comments = () => {
  const [comments, setComments] = useState([]);
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({ comment: '', subject: '', status: 'pending' });

  const fetchComments = async () => {
    const res = await API.get('/comment/commentsdata');
    setComments(res.data.map((x, i) => ({ ...x, id: x._id, no: i + 1 })));
  };

  useEffect(() => { fetchComments(); }, []);

  const handleSave = async () => {
    try {
      if (editId) await API.put(`/comment/updatecomment/${editId}`, form);
      else await API.post('/comment/addcomment', form);
      fetchComments(); setOpen(false); setEditId(null);
      setForm({ comment: '', subject: '', status: 'pending' });
      Swal.fire('Success', editId ? 'Comment updated!' : 'Comment added!', 'success');
    } catch (err) { Swal.fire('Error', err.message, 'error'); }
  };

  const handleDelete = (id) => {
    Swal.fire({ title: 'Delete comment?', icon: 'warning', showCancelButton: true, confirmButtonColor: '#d33' })
      .then(r => { if (r.isConfirmed) API.delete(`/comment/deletecomment/${id}`).then(fetchComments); });
  };

  const columns = [
    { field: 'no', headerName: 'ID', width: 70 },
    { field: 'comment', headerName: 'Comment', width: 200 },
    { field: 'subject', headerName: 'Subject', width: 200 },
    { field: 'status', headerName: 'Status', width: 100 },
    { field: 'actions', headerName: 'Actions', width: 200, renderCell: (p) => (
      <Box>
        <Button size="small" variant="contained" color="primary" sx={{ mr: 1 }}
          onClick={() => { setForm({ comment: p.row.comment, subject: p.row.subject, status: p.row.status }); setEditId(p.row._id); setOpen(true); }}>UPDATE</Button>
        <Button size="small" variant="contained" color="error" onClick={() => handleDelete(p.row._id)}>DELETE</Button>
      </Box>
    )}
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" align="center" gutterBottom>Comments</Typography>
      <Box sx={{ mb: 2, display: 'flex', justifyContent: 'center' }}>
        <Button variant="outlined" onClick={() => { setEditId(null); setForm({ comment: '', subject: '', status: 'pending' }); setOpen(true); }}>ADD COMMENT</Button>
      </Box>
      <DataGrid rows={comments} columns={columns} pageSize={10} autoHeight />

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth>
        <DialogTitle>{editId ? 'Update Comment' : 'Add Comment'}</DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 2 }}>
          <TextField label="Comment" value={form.comment} onChange={e => setForm({ ...form, comment: e.target.value })} fullWidth />
          <TextField label="Subject" value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} fullWidth />
          <TextField select label="Status" value={form.status} onChange={e => setForm({ ...form, status: e.target.value })} fullWidth>
            {['pending','approved','rejected'].map(s => <MenuItem key={s} value={s}>{s}</MenuItem>)}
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

export default Comments;
