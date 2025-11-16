import { connect } from "react-redux";
import { ADD_TO_CART, addToCart, removeFromCart } from "../../redux/actions/cartActions";
import Product from "../Product/Product";

const Shop = (props) => {
    console.log(props);
    const {products, addToCart} = props;
    return (
        <div>
            <h2>This is Shop</h2>
            {
                products.map(product => <Product key={product.id} addToCart={addToCart} product={product} />)
            }
        </div>
    );
};

const mapStateToProps = state => {
    return state;
    console.log('Map State to props',state);
    return {
        cart: state.cart,
        products: state.products,
    }
}

const mapDispatchToProps = {
    addToCart: addToCart,
    removeFromCart: removeFromCart,
}

// const connectToStore = connect(mapStateToProps, mapDispatchToProps);

// const connectedComponent = connectToStore(Shop);

export default connect(mapStateToProps, mapDispatchToProps)(Shop);