import React from 'react';
import BooksList from './components/BooksList';
import './styles/App.css';

const App = () => {
  return (
    <div>
      <h1>Book Sorting App</h1>
      <BooksList />
    </div>
  );
};

export default App;