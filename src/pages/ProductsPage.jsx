import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Paper
} from '@mui/material';
import { Edit, Delete, Visibility } from '@mui/icons-material';
import api from '../utils/axios';
import Header from '../shared/Header';

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');

  useEffect(() => {
    if (!token) return navigate('/');
    api.get('/products')
      .then(res => {
        console.log("🔍 Product Response:", res.data);
        setProducts(res.data.data.data);
      })
      .catch(() => alert('Failed to load products'));
  }, [token, navigate]);

  return (
    <>
      <Header />
      <Container>
        <Typography variant="h4" mt={4} mb={2}>Products</Typography>

        {role === 'super_admin' && (
          <Button
            variant="contained"
            color="secondary"
            onClick={() => navigate('/products/create')}
            sx={{ mb: 2 }}
          >
            + Create New Product
          </Button>
        )}

        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Price</TableCell>
                <TableCell>Description</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {products.map((product) => (
                <TableRow key={product.id}>
                  <TableCell>{product.name}</TableCell>
                  <TableCell>${parseFloat(product.price).toFixed(2)}</TableCell>
                  <TableCell>{product.description}</TableCell>
                  <TableCell>
                <IconButton color="primary" onClick={() => navigate(`/products/edit/${product.id}`)}>
                      <Edit />
                    </IconButton>
                    <IconButton color="error">
                      <Delete />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}

                <TableRow>
            <TableCell colSpan={4}>
                <Button
                variant="outlined"
                color="secondary"
                fullWidth
                onClick={() => navigate('/products/create')}
                >
                + Add New Product
                </Button>
            </TableCell>
            </TableRow>

            </TableBody>
          </Table>
        </TableContainer>
      </Container>
    </>
  );
};

export default ProductsPage;