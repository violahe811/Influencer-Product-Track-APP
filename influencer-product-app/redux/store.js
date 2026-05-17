import { createStore } from "redux";

import productReducer from "./reducers";

// Create Redux Store
const store = createStore(productReducer);

export default store;