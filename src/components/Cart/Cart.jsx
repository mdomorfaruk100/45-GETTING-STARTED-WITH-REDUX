import { connect } from "react-redux";
import { removeFromCart } from "../../redux/actions/cartActions";

const Cart = props => {
    const {cart, removeFromCart} = props;
console.log(cart);
    return (
        <div>
            <h4>This is Cart</h4>
            <ul>
                {
                    cart.map(id => <li>{id} <button 
                    onClick={()=> removeFromCart(id)} 
                    style={{marginBottom: '5px'}}>X</button></li>)
                }
            </ul>
        </div>
    );
};

const mapStateToProps = state => {
    return {
        cart: state.cart,
    }
}

const mapDispatchToProps = {
    removeFromCart: removeFromCart,
}

export default connect(mapStateToProps, mapDispatchToProps)(Cart);