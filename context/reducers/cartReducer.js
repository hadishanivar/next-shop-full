import Cookie from "js-cookie";

function persistCart(cart) {
    Cookie.set("cart", JSON.stringify(cart));
}

export const cartReducer = (state, action) => {
    switch (action.type) {
        case "ADD_ITEMS": {
            const newItem = action.payload;
            const currentItems = state.cart?.cartItems || [];
            const existingItem = currentItems.find((item) => item.slug === newItem.slug);
            const cartItems = existingItem
                ? currentItems.map((item) => (item.slug === existingItem.slug ? newItem : item))
                : [...currentItems, newItem];
            const cart = { ...state.cart, cartItems };

            persistCart(cart);
            return { ...state, cart };
        }

        case "DELETE_ITEM": {
            const cartItems = (state.cart?.cartItems || []).filter(
                (item) => item.slug !== action.payload.slug
            );
            const cart = { ...state.cart, cartItems };

            persistCart(cart);
            return { ...state, cart };
        }

        case "SAVE_SHIPPING_DATA": {
            const cart = {
                ...state.cart,
                shippingData: {
                    ...state.cart?.shippingData,
                    ...action.payload,
                },
            };

            persistCart(cart);
            return { ...state, cart };
        }

        case "SAVE_PAYMENT_METHOD": {
            const cart = { ...state.cart, paymentMethod: action.payload };

            persistCart(cart);
            return { ...state, cart };
        }

        default:
            return state;
    }
};
