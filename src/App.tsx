
import React from 'react';
import { Provider } from 'react-redux';
import { store } from './store';
import UserList from './components/UserList';
import { Container } from '@mui/material';

const App: React.FC = () => (
  <Provider store={store}>
    <Container maxWidth="md">
      <UserList />
    </Container>
  </Provider>
);

export default App;