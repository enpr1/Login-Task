import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  TextField,
  Button,
  Paper,
  Box,
} from '@mui/material';
import api from '../utils/axios';

const EditProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState({
    name: '',
    price: '',
    description: ''
  });

  useEffect(() => {
    api.get(`/products/${id}`)
      .then(res => {
        const data = res.data.data;
        setProduct({
          name: data.name,
          price: data.price,
          description: data.description
        });
      })
      .catch(() => alert('Failed to load product'));
  }, [id]);

  const handleChange = (e) => {
    setProduct(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSave = () => {
    api.put(`/products/${id}`, product)
      .then(() => {
        alert('The product has been updated successfully');
        navigate('/products');
      })
      .catch(() => alert('Product update failed'));
  };

  return (
    <Container maxWidth="sm">
      <Paper sx={{ p: 4, mt: 4 }}>
        <Typography variant="h5" mb={2}>Edit Product</Typography>
        <Box display="flex" flexDirection="column" gap={2}>
          <TextField
            label="Name"
            name="name"
            value={product.name}
            onChange={handleChange}
          />
          <TextField
            label="Price"
            name="price"
            type="number"
            value={product.price}
            onChange={handleChange}
          />
          <TextField
            label="Description"
            name="description"
            multiline
            rows={4}
            value={product.description}
            onChange={handleChange}
          />
          <Button variant="contained" color="primary" onClick={handleSave}>
            Save
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};

export default EditProductPage;