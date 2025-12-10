import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const AdminPage = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);
  const [newProduct, setNewProduct] = useState({ title: '', price: '', description: '', category: '', image: '' });
  const [editingProduct, setEditingProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAccessAndLoadData = async () => {
      const userInfo = JSON.parse(localStorage.getItem('userInfo'));

      if (!userInfo || !userInfo.isAdmin) {
        alert('Access Denied: Admins only.');
        navigate('/');
      } else {
        await Promise.all([fetchProducts(), fetchUsers()]);
        setLoading(false);
      }
    };

    checkAccessAndLoadData();
  }, [navigate]);

  const fetchProducts = async () => {
    try {
      const res = await axios.get('http://localhost:3001/api/products');
      setProducts(res.data);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await axios.get('http://localhost:3001/api/users');
      setUsers(res.data);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const handleAddOrUpdateProduct = async () => {
    try {
      if (editingProduct) {
        await axios.put(`http://localhost:3001/api/products/${editingProduct.id}`, newProduct);
        alert('Product updated!');
      } else {
        await axios.post('http://localhost:3001/api/products', newProduct);
        alert('Product added!');
      }
      setNewProduct({ title: '', price: '', description: '', category: '', image: '' });
      setEditingProduct(null);
      fetchProducts();
    } catch (error) {
      console.error('Error saving product:', error);
      alert('Failed to save product.');
    }
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setNewProduct({
      title: product.title,
      price: product.price,
      description: product.description,
      category: product.category,
      image: product.image,
    });
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    try {
      await axios.delete(`http://localhost:3001/api/products/${id}`);
      alert('Product deleted!');
      fetchProducts();
    } catch (error) {
      console.error('Error deleting product:', error);
      alert('Failed to delete product.');
    }
  };

  const handleUpdateUser = async (id, isAdmin) => {
    try {
      const user = users.find((u) => u.id === id);
      if (!user) return;

      await axios.put(`http://localhost:3001/api/users/${id}`, {
        name: user.name,
        email: user.email,
        isAdmin,
      });

      alert('User permissions updated!');
      fetchUsers();
    } catch (error) {
      console.error('Error updating user:', error);
      alert('Failed to update user.');
    }
  };

  const handleDeleteUser = async (id) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    try {
      await axios.delete(`http://localhost:3001/api/users/${id}`);
      alert('User deleted!');
      fetchUsers();
    } catch (error) {
      console.error('Error deleting user:', error);
      alert('Failed to delete user.');
    }
  };

  const styles = {
    container: { padding: '20px' },
    section: { marginBottom: '40px' },
    input: { margin: '5px', padding: '8px', width: '220px' },
    button: { margin: '5px', padding: '6px 12px', backgroundColor: '#ff7f0e', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' },
    deleteButton: { backgroundColor: '#dc3545' },
    table: { width: '100%', borderCollapse: 'collapse', marginTop: '20px' },
    thtd: { border: '1px solid #ccc', padding: '10px', textAlign: 'center' },
    title: { textAlign: 'center', marginBottom: '20px' }
  };

  if (loading) return <div style={{ textAlign: 'center', marginTop: '50px' }}>Loading Admin Panel...</div>;

  return (
    <div style={styles.container}>
      {/* Products Management */}
      <div style={styles.section}>
        <h2 style={styles.title}>Manage Products</h2>
        <div>
          <input
            style={styles.input}
            type="text"
            placeholder="Title"
            value={newProduct.title}
            onChange={(e) => setNewProduct({ ...newProduct, title: e.target.value })}
          />
          <input
            style={styles.input}
            type="number"
            placeholder="Price"
            value={newProduct.price}
            onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
          />
          <input
            style={styles.input}
            type="text"
            placeholder="Description"
            value={newProduct.description}
            onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
          />
          <input
            style={styles.input}
            type="text"
            placeholder="Category"
            value={newProduct.category}
            onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
          />
          <input
            style={styles.input}
            type="text"
            placeholder="Image URL"
            value={newProduct.image}
            onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
          />
          <button style={styles.button} onClick={handleAddOrUpdateProduct}>
            {editingProduct ? 'Update Product' : 'Add Product'}
          </button>
        </div>

        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.thtd}>ID</th>
              <th style={styles.thtd}>Title</th>
              <th style={styles.thtd}>Price</th>
              <th style={styles.thtd}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td style={styles.thtd}>{product.id}</td>
                <td style={styles.thtd}>{product.title}</td>
                <td style={styles.thtd}>${product.price}</td>
                <td style={styles.thtd}>
                  <button style={styles.button} onClick={() => handleEditProduct(product)}>Edit</button>
                  <button
                    style={{ ...styles.button, ...styles.deleteButton }}
                    onClick={() => handleDeleteProduct(product.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Users Management */}
      <div style={styles.section}>
        <h2 style={styles.title}>Manage Users</h2>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.thtd}>ID</th>
              <th style={styles.thtd}>Email</th>
              <th style={styles.thtd}>Is Admin?</th>
              <th style={styles.thtd}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td style={styles.thtd}>{user.id}</td>
                <td style={styles.thtd}>{user.email}</td>
                <td style={styles.thtd}>{user.isAdmin ? 'Yes' : 'No'}</td>
                <td style={styles.thtd}>
                  <button style={styles.button} onClick={() => handleUpdateUser(user.id, !user.isAdmin)}>
                    {user.isAdmin ? 'Revoke Admin' : 'Make Admin'}
                  </button>
                  <button
                    style={{ ...styles.button, ...styles.deleteButton }}
                    onClick={() => handleDeleteUser(user.id)}
                  >
                    Delete User
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminPage;

