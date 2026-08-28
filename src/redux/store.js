import { createStore, applyMiddleware, combineReducers } from 'redux';
import thunk from 'redux-thunk';
import { bookReducer } from './reducer';

const rootReducer = combineReducers({
  booksState: bookReducer,
});

const store = createStore(rootReducer, applyMiddleware(thunk));

export default store;