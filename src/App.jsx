


import React from 'react';
import TodoList from './componontes/todoList.jsx';
import CharCounter from './componontes/live_chracter_counter.jsx';
import SimpleUserForm from './componontes/simple_user_form.jsx';
import FakeSearch from './componontes/fake_search.jsx';


const App = () => {
  return (
    <main style={{ display: 'flex', justifyContent: 'center', marginTop: '50px' }}>
      {/* <TodoList/> */}
      {/* <CharCounter/> */}
      {/* <SimpleUserForm/> */}
      <FakeSearch/>
    </main>
  );
};

export default App;