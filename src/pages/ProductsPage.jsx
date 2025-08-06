import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Typography, Button, List, ListItem, ListItemText } from '@mui/material';
import api from '../utils/axios';
import Header from '../shared/Header';

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');

  useEffect(() => {
    if (!token) return navigate('/');
    api.get('/products', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => setProducts(res.data.data))
      .catch(() => alert('Failed to load products'));
  }, [token, navigate]);

  return (
    <>
      <Header />
      <Container>
        <Typography variant="h4" mt={4} mb={2}>Products</Typography>

        {role === 'super_admin' && (
          <Button variant="contained" color="secondary" onClick={() => navigate('/products/create')}>
            + Create New Product
          </Button>
        )}

        <List>
          {products.map((product) => (
            <ListItem key={product.id} divider>
              <ListItemText primary={product.name} secondary={`Price: $${product.price}`} />
            </ListItem>
          ))}
        </List>
      </Container>
    </>
  );
};

export default ProductsPage;