/*import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Signup = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:3001/api/auth/register', form);
      alert('Signup success');
      navigate('/signin');
    } catch (err) {
      console.error(err);
      alert('Signup failed');
    }
  };

  const styles = {
    form: {
      maxWidth: '400px',
      margin: '50px auto',
      padding: '30px',
      backgroundColor: '#f4f4f4',
      borderRadius: '8px',
      boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
      display: 'flex',
      flexDirection: 'column',
      gap: '15px',
    },
    input: {
      padding: '10px',
      fontSize: '1rem',
      borderRadius: '5px',
      border: '1px solid #ccc',
    },
    button: {
      padding: '10px',
      fontSize: '1.1rem',
      backgroundColor: '#fc0845',
      color: 'white',
      border: 'none',
      borderRadius: '5px',
      cursor: 'pointer',
      transition: 'background-color 0.2s',
    },
  };

  const handleButtonHoverEnter = (e) => {
    e.target.style.backgroundColor = '#d00739';
  };

  const handleButtonHoverLeave = (e) => {
    e.target.style.backgroundColor = '#fc0845';
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <input
        name="name"
        placeholder="Name"
        onChange={handleChange}
        style={styles.input}
      />
      <input
        name="email"
        type="email"
        placeholder="Email"
        onChange={handleChange}
        style={styles.input}
      />
      <input
        name="password"
        type="password"
        placeholder="Password"
        onChange={handleChange}
        style={styles.input}
      />
      <button
        type="submit"
        style={styles.button}
        onMouseEnter={handleButtonHoverEnter}
        onMouseLeave={handleButtonHoverLeave}
      >
        Sign Up
      </button>
    </form>
  );
};

export default Signup;*/

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Signup = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      await axios.post('http://localhost:3001/api/auth/register', form);
      alert('Signup successful!');
      navigate('/signin');
    } catch (err) {
      console.error(err);
      setError('Signup failed. Please try again.');
    }
  };

  const styles = {
    form: {
      maxWidth: '400px',
      margin: '50px auto',
      padding: '30px',
      backgroundColor: '#f4f4f4',
      borderRadius: '8px',
      boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
      display: 'flex',
      flexDirection: 'column',
      gap: '15px',
    },
    input: {
      padding: '10px',
      fontSize: '1rem',
      borderRadius: '5px',
      border: '1px solid #ccc',
    },
    button: {
      padding: '10px',
      fontSize: '1.1rem',
      backgroundColor: '#fc0845',
      color: 'white',
      border: 'none',
      borderRadius: '5px',
      cursor: 'pointer',
      transition: 'background-color 0.2s',
    },
    error: {
      color: 'red',
      textAlign: 'center',
    }
  };

  const handleButtonHoverEnter = (e) => {
    e.target.style.backgroundColor = '#d00739';
  };

  const handleButtonHoverLeave = (e) => {
    e.target.style.backgroundColor = '#fc0845';
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <h2 style={{ textAlign: 'center' }}>Sign Up</h2>
      {error && <p style={styles.error}>{error}</p>}
      <input
        name="name"
        placeholder="Name"
        onChange={handleChange}
        style={styles.input}
        required
      />
      <input
        name="email"
        type="email"
        placeholder="Email"
        onChange={handleChange}
        style={styles.input}
        required
      />
      <input
        name="password"
        type="password"
        placeholder="Password"
        onChange={handleChange}
        style={styles.input}
        required
      />
      <button
        type="submit"
        style={styles.button}
        onMouseEnter={handleButtonHoverEnter}
        onMouseLeave={handleButtonHoverLeave}
      >
        Sign Up
      </button>
    </form>
  );
};

export default Signup;












