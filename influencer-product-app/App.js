import React from "react";
import { Provider } from "react-redux";

import store from "./redux/store";
import ProductTrackerScreen from "./screens/ProductTrackerScreen";

export default function App() {
  return (
    <Provider store={store}>
      <ProductTrackerScreen />
    </Provider>
  );
}