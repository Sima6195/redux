
import { INCREASE_COUNT,
     DECREASE_COUNT, RESET,
      FETCH_PRODUCTS } from './actions';

export default function AppReducer(state, action) {
  switch (action.type) {
    case INCREASE_COUNT:

      return { ...state, counter: state.counter ++ };

    case DECREASE_COUNT:
  
      return { ...state, counter: state.counter -- };

    case RESET:
      
      return { ...state, counter: 0 };

    case FETCH_PRODUCTS:

      return { ...state, products: action.payload };

    default:
     
      return state;
  }
}


