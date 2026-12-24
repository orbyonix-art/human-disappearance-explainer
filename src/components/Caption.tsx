import React from 'react';

export const Caption = ({ text }: { text: string }) => (
  <div style={{
    position: 'absolute',
    top: '70%',
    width: '100%',
    textAlign: 'center',
    fontSize: '30px',
    fontWeight: 'bold',
    color: '#333',
    padding: '10px'
  }}>
    {text}
  </div>
);
