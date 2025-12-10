import React from 'react';

import cayden from "../assets/images/cayden.jpeg";
import sihoon from "../assets/images/profile.jpeg";

const Authors = () => {
  const styles = {
    container: {
      maxWidth: '1200px',
      margin: '50px auto',
      padding: '20px',
      backgroundColor: '#f4f4f4',
      borderRadius: '8px',
      boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
      fontFamily: 'Arial, sans-serif',
    },
    title: {
      textAlign: 'center',
      fontSize: '2.5rem',
      color: '#333',
      marginBottom: '40px',
    },
    authorCard: {
      display: 'flex',
      alignItems: 'center',
      backgroundColor: '#fff',
      padding: '20px',
      marginBottom: '20px',
      borderRadius: '8px',
      boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
    },
    authorImage: {
      width: '100px',
      height: '100px',
      borderRadius: '50%',
      objectFit: 'cover',
      marginRight: '20px',
    },
    authorInfo: {
      flex: 1,
    },
    authorName: {
      fontSize: '1.8rem',
      color: '#ff7f0e',
      marginBottom: '5px',
    },
    netID: {
      fontSize: '1rem',
      color: '#555',
      marginBottom: '10px',
    },
    bio: {
      color: '#333',
    },
  };

  const authors = [
    {
      name: 'Cayden Olsen',
      netID: 'colsen9',
      bio: 'Lead Developer and UI Designer.',
      image: cayden, // ✅ use the imported cayden image
    },
    {
      name: 'Sihoon Lee',
      netID: 'js5678',
      bio: 'Backend Specialist and Database Engineer.',
      image: sihoon, // ✅ use the imported sihoon image
    },
  ];

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Meet the Authors</h1>
      {authors.map((author, index) => (
        <div key={index} style={styles.authorCard}>
          <img src={author.image} alt={author.name} style={styles.authorImage} />
          <div style={styles.authorInfo}>
            <h2 style={styles.authorName}>{author.name}</h2>
            <p style={styles.netID}>NetID: {author.netID}</p>
            <p style={styles.bio}>{author.bio}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Authors;

