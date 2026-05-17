import {
  ADD_PRODUCT,
  DELETE_PRODUCT,
  TOGGLE_STATUS,
} from "./actions";

// Initial Redux State
const initialState = {
  products: [],
};

// Reducer
// A reducer must always return a NEW state object
// Never mutate state directly
const productReducer = (state = initialState, action) => {

  switch (action.type) {

    case ADD_PRODUCT:

      // Return a new state object with the new product added
      return {
        ...state,
        products: [...state.products, action.payload],
      };

    case DELETE_PRODUCT:

      // Remove product by filtering the array
      return {
        ...state,
        products: state.products.filter(
          item => item.id !== action.payload
        ),
      };

    case TOGGLE_STATUS:

      // Toggle completed status
      return {
        ...state,
        products: state.products.map(item =>
          item.id === action.payload
            ? {
                ...item,
                completed: !item.completed,
              }
            : item
        ),
      };

    default:

      // Always return current state for unknown actions
      return state;
  }
};

export default productReducer;