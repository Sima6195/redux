import React, { useEffect, useReducer } from 'react';
import AppContext from './AppContext';
import AppReducer from './AppReducer';
import {
  INCREASE_COUNT,
  DECREASE_COUNT,
  RESET,
  FETCH_PRODUCTS
} from './actions';

function AppState({ children }) {
  const initialState = {
    counter: 0,
    products: []
  };

  const [state, dispatch] = useReducer(AppReducer, initialState);

  // Action dispatcher for increasing count
  function countUp() {
    dispatch({ type: INCREASE_COUNT });
  }

  // Action dispatcher for decreasing count
  function countDown() {
    dispatch({ type: DECREASE_COUNT });
  }

  // Action dispatcher for reset
  function resetCount() {
    dispatch({ type: RESET });
  }

  // Fetch products from API on mount
  useEffect(() => {
    fetch('https://dummyjson.com/products')
      .then((response) => response.json())
      .then((data) => {
        dispatch({ type: FETCH_PRODUCTS, payload: data.products });
      })
      .catch((error) => console.error('Error fetching products:', error));
  }, []);

  return (
    <AppContext.Provider
      value={{
        state,
        dispatch,
        countUp,
        countDown,
        resetCount,
        counter: state.counter,
        products: state.products
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export default AppState;
