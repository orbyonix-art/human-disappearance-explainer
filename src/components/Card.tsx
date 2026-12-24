import React from 'react';

export const Card = ({ text, delay }: { text: string; delay: number }) => (
  <div style={{ 
    padding: '20px', 
    margin: '10px', 
    background: 'white', 
    borderRadius: '10px', 
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    animation: `popIn 0.5s ease-out forwards ${delay}s`,
    opacity: 0,
    transform: 'scale(0.8)'
  }}>
    <h2 style={{ fontSize: '24px', color: '#333' }}>{text}</h2>
  </div>
);

// Add keyframes for animation in the main CSS file later
