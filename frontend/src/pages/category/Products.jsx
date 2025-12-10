import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Products = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get('http://localhost:3001/api/products');
        setProducts(response.data);
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    };
    fetchProducts();
  }, []);

  const styles = {
    pageBackground: {
      minHeight: '100vh',
      backgroundColor: '#f9f9f9',
      padding: '30px',
    },
    container: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, 300px)', // Fixed 300px card width
      gap: '20px',
      justifyContent: 'start', // ⭐ force cards to align top-left
    },
    item: {
      backgroundColor: '#ffffff',
      borderRadius: '10px',
      padding: '15px',
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
      textAlign: 'center',
      transition: 'transform 0.2s',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
    },
    image: {
      width: '100%',
      height: '200px',
      objectFit: 'cover',
      borderRadius: '8px',
      marginBottom: '10px',
    },
    productTitle: {
      fontSize: '1.3rem',
      color: '#ff7f0e',
      marginBottom: '10px',
      minHeight: '48px',
      overflow: 'hidden',
    },
    description: {
      fontSize: '0.9rem',
      color: '#555',
      marginBottom: '8px',
      minHeight: '40px',
      overflow: 'hidden',
    },
    price: {
      fontSize: '1.2rem',
      fontWeight: 'bold',
      color: '#28a745',
      marginBottom: '10px',
    },
    addToCartButton: {
      padding: '8px 15px',
      backgroundColor: '#ff7f0e',
      color: 'white',
      border: 'none',
      borderRadius: '5px',
      cursor: 'pointer',
      transition: 'background-color 0.2s',
    },
    title: {
      textAlign: 'center',
      fontSize: '2.2rem',
      marginBottom: '30px',
      color: '#333',
    },
  };

  const handleMouseEnter = (e) => {
    e.currentTarget.style.transform = 'translateY(-5px)';
  };

  const handleMouseLeave = (e) => {
    e.currentTarget.style.transform = 'translateY(0)';
  };

  const handleButtonHoverEnter = (e) => {
    e.target.style.backgroundColor = '#e06900';
  };

  const handleButtonHoverLeave = (e) => {
    e.target.style.backgroundColor = '#ff7f0e';
  };

  return (
    <div style={styles.pageBackground}>
      <h1 style={styles.title}>All Products</h1>
      <div style={styles.container}>
        {products.map((product) => (
          <div
            key={product.id}
            style={styles.item}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <img
              src={product.image || '/placeholder.jpg'}
              alt={product.title || 'Unnamed Product'}
              style={styles.image}
            />
            <h2 style={styles.productTitle}>{product.title || 'No Title'}</h2>
            <p style={styles.description}>{product.description || 'No description available.'}</p>
            <p style={styles.price}>${Number(product.price || 0).toFixed(2)}</p>

            <button
              style={styles.addToCartButton}
              onMouseEnter={handleButtonHoverEnter}
              onMouseLeave={handleButtonHoverLeave}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;




