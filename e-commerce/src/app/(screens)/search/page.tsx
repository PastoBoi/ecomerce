import React from 'react';

export default function SearchPage() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      padding: 16,
    }}>
      <h1 style={{
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 8,
      }}>
        Welcome to the Search Page
      </h1>
      <p style={{
        fontSize: 16,
        textAlign: 'center',
      }}>
        This is the search functionality of our e-commerce application.
      </p>
    </div>
  );
}