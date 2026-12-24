import React from 'react';
import { Card } from './components/Card';
import { Presenter } from './components/Presenter';
import { Caption } from './components/Caption';

export const App = () => (
  <div style={{
    width: '1080px',
    height: '1920px',
    background: 'radial-gradient(circle, #f0f0f0 10%, transparent 10%)',
    backgroundSize: '40px 40px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative'
  }}>
    <h1 style={{ fontSize: '80px', color: 'black', marginBottom: '50px' }}>
      What if humans 
      <span style={{ color: 'red', fontStyle: 'italic', marginLeft: '15px' }}>vanished</span>?
    </h1>
    <Card text="Power grids fail instantly." delay={1} />
    <Card text="Within days, cities go dark." delay={2} />
    <Card text="Nature reclaims the streets." delay={3} />
    <Presenter />
    <Caption text="What if humans vanished?" />
  </div>
);
