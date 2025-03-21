import React from 'react';
import { Provider } from 'react-redux';
import { store } from './store';
import UserList from './components/UserList';
import CreateUser from './components/CreateUser';

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <div>
        <h1>RTK Query with JSONPlaceholder</h1>
        <CreateUser />
        <UserList />
      </div>
    </Provider>
  );
};

export default App;
