import React from 'react';
import Notes from './components/Notes';
import Calendar from './components/Calendar';
import CompanyDatabase from './components/CompanyDatabase';

function App() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Simple AI Assistant</h1>
      <Calendar />
      <Notes />
      <CompanyDatabase />
    </div>
  );
}

export default App;
