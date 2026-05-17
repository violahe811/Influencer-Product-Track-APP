// Action Types
export const ADD_PRODUCT = "ADD_PRODUCT";
export const DELETE_PRODUCT = "DELETE_PRODUCT";
export const TOGGLE_STATUS = "TOGGLE_STATUS";

// Action Creator
// This function creates an action object for adding a product
export const addProduct = (product) => ({
  type: ADD_PRODUCT,
  payload: product,
});

// Action Creator
// This function creates an action object for deleting a product
export const deleteProduct = (id) => ({
  type: DELETE_PRODUCT,
  payload: id,
});

// Action Creator
// This function creates an action object for toggling product status
export const toggleStatus = (id) => ({
  type: TOGGLE_STATUS,
  payload: id,
});