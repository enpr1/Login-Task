import React from 'react';
import { AppBar, Toolbar, Typography, Box } from '@mui/material';
import logo from '../icons/logo.jpg';

const Header = () => {
  return (
    <AppBar position="static" color="primary">
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <img src={logo} alt="Logo" style={{ height: 40, marginRight: 10, borderRadius: 6 }} />
        </Box>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1, textAlign: 'center', fontWeight: 'bold' }}>
          Beauty Reader
        </Typography>
        <Box sx={{ width: 50 }} />
      </Toolbar>
    </AppBar>
  );
};

export default Header;