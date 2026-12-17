import { Provider } from "react-redux";

import { store } from "./store/store";
import CartPage from "./CartPage";

const CartApp = () => {
    return (
        <Provider store={store}>
            <CartPage />
        </Provider>
    );
};

export default CartApp;