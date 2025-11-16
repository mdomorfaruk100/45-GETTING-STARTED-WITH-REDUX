import { ADD_TO_CART, REMOVE_FROM_CART } from "../actions/cartActions";

const initialState = {
    cart: [],
    products: [],
}

const cartReducers = (state = initialState, action) => {
    switch (action.type) {
        case ADD_TO_CART:
            {
                const newId = action.id;
                const newCart = [...state.cart, newId];
                return {
                    cart: newCart,
                };
            }
        case REMOVE_FROM_CART:
            {
                const id = action.id;
                const newCart = state.cart.filter(item => item.id !== id);
                return {
                    cart: [newCart]
                }
            }
        default:
            return state;
    }
}

export default cartReducers;