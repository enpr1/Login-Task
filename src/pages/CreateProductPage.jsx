import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TextField, Button, Container, Typography, Paper } from '@mui/material';
import api from '../utils/axios';
import Header from '../shared/Header';

const CreateProductPage = () => {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const handleCreate = async () => {
    try {
      await api.post('/products', { name, price: parseFloat(price) }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert('Product created');
      navigate('/products');
    } catch (err) {
      alert('Failed to create product');
    }
  };

  return (
    <>
      <Header />
      <Container maxWidth="sm">
        <Paper sx={{ p: 4, mt: 8 }}>
          <Typography variant="h5" mb={2}>Create New Product</Typography>
          <TextField
            label="Product Name"
            fullWidth
            margin="normal"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <TextField
            label="Price"
            type="number"
            fullWidth
            margin="normal"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
          <Button
            fullWidth
            variant="contained"
            color="primary"
            sx={{ mt: 2 }}
            onClick={handleCreate}
          >
            Create Product
          </Button>
        </Paper>
      </Container>
    </>
  );
};

export default CreateProductPage;