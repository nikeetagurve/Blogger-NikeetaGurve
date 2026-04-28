import React, { useState } from 'react';
import { Box, Button, TextField, Typography, Paper, InputAdornment, IconButton } from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import LockIcon from '@mui/icons-material/Lock';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      navigate('/posts');
    } catch (err) {
      Swal.fire('Error', err.response?.data?.message || 'Login failed', 'error');
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: '#f5f5f5' }}>
      <Paper elevation={4} sx={{ p: 5, width: 400, borderRadius: 3 }}>
        <Typography variant="h4" align="center" fontWeight="bold" gutterBottom>Sign In</Typography>
        <form onSubmit={handleLogin}>
          <TextField fullWidth label="Email" type="email" value={email} onChange={e => setEmail(e.target.value)}
            margin="normal" required
            InputProps={{ startAdornment: <InputAdornment position="start"><EmailIcon /></InputAdornment> }} />
          <TextField fullWidth label="Password" type={showPass ? 'text' : 'password'} value={password}
            onChange={e => setPassword(e.target.value)} margin="normal" required
            InputProps={{
              startAdornment: <InputAdornment position="start"><LockIcon /></InputAdornment>,
              endAdornment: <InputAdornment position="end">
                <IconButton onClick={() => setShowPass(!showPass)}>{showPass ? <VisibilityOff /> : <Visibility />}</IconButton>
              </InputAdornment>
            }} />
          <Button fullWidth variant="outlined" type="submit" sx={{ mt: 3, py: 1.5, color: '#e91e8c', borderColor: '#e91e8c' }}>
            LOGIN
          </Button>
        </form>
        <Typography align="center" sx={{ mt: 2, color: 'text.secondary' }}>
          Need an account? <span style={{ color: '#1976d2', cursor: 'pointer' }}>Register here</span>
        </Typography>
      </Paper>
    </Box>
  );
};

export default Login;
