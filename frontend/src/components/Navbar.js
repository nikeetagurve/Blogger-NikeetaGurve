import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ArticleIcon from '@mui/icons-material/Article';
import PersonIcon from '@mui/icons-material/Person';
import CategoryIcon from '@mui/icons-material/Category';
import CommentIcon from '@mui/icons-material/Comment';
import ManageAccountsIcon from '@mui/icons-material/ManageAccounts';
import LogoutIcon from '@mui/icons-material/Logout';

const Navbar = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => { logout(); navigate('/login'); };

  const navItems = [
    { label: 'Posts', path: '/posts', icon: <ArticleIcon /> },
    { label: 'Authors', path: '/authors', icon: <PersonIcon /> },
    { label: 'Categories', path: '/categories', icon: <CategoryIcon /> },
    { label: 'Comments', path: '/comments', icon: <CommentIcon /> },
    { label: 'Accounts', path: '/accounts', icon: <ManageAccountsIcon /> },
  ];

  return (
    <AppBar position="static" sx={{ bgcolor: '#ff9800' }}>
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 0, mr: 3, fontWeight: 'bold' }}>
          Blogger
        </Typography>
        <Box sx={{ flexGrow: 1, display: 'flex', gap: 1 }}>
          {navItems.map(item => (
            <Button key={item.path} color="inherit" startIcon={item.icon}
              onClick={() => navigate(item.path)}>
              {item.label}
            </Button>
          ))}
        </Box>
        <Button color="inherit" startIcon={<LogoutIcon />} onClick={handleLogout}>Logout</Button>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
