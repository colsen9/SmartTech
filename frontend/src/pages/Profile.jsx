import React, { useContext } from 'react';
import { AuthContext } from "../context/AuthContext";

const Profile = () => {
  const { userInfo } = useContext(AuthContext);

  const styles = {
    container: {
      maxWidth: '600px',
      margin: '50px auto',
      padding: '30px',
      backgroundColor: '#f4f4f4',
      borderRadius: '8px',
      boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
      textAlign: 'center',
    },
    title: {
      fontSize: '2rem',
      marginBottom: '20px',
      color: '#333',
    },
    info: {
      marginBottom: '10px',
      fontSize: '1.2rem',
      color: '#555',
    },
    adminStatus: {
      marginTop: '20px',
      fontSize: '1.3rem',
      color: '#fc0845',
      fontWeight: 'bold',
    }
  };

  if (!userInfo) {
    return <div style={{ textAlign: 'center', marginTop: '50px' }}>You are not logged in.</div>;
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>My Profile</h1>
      <div style={styles.info}><strong>Name:</strong> {userInfo.name}</div>
      <div style={styles.info}><strong>Email:</strong> {userInfo.email}</div>
      <div style={styles.adminStatus}>
        {userInfo.isAdmin ? 'You are an Admin ✅' : 'Standard User'}
      </div>
    </div>
  );
};

export default Profile;



