import React from 'react';
import { UserProvider } from './context/UserContext';
import UsersPage from './pages/UsersPage';

function App() {
  return (
    <UserProvider>
      <div className="App">
        <UsersPage />
      </div>
    </UserProvider>
  );
}

export default App;
