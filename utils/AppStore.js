import cartReducer from "./cartSlice";
import {configureStore, createReducer} from "@reduxjs/toolkit"

const AppStore = configureStore({
    reducer: {
        cart: cartReducer, 
    }
});
export default AppStore;