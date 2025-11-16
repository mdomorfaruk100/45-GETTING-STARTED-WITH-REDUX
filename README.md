# 45-8 use redux state and redux actions from a child component

## connect() method of redux is used to connect a component to redux for using redux store data. first param is a state and second param is object of eventHandler.

## the arg callback function is state. we will return a state from this function. and this return will be an object. we will receive data as according the state object key.

### ==> const mapStateToProps = state => {
### ==>     return {
### ==>         cart: state.cart,
### ==>         products: state.products,
### ==>     }
### ==> }

## In event handler object we will add action event handler ad key value in The object. we will receive event handler as props.

### ==> const mapDispatchToProps = {
### ==>     addToCart: addToCart,
### ==>     removeFromCart: removeFromCart,
### ==> }

### the connect() method will return a method on this returned method we will pass our component. And this method will return a connected component. We will export this connected component.

### ==> const connectToStore = connect(mapStateProps, mapDispatchToProps);
### ==> const connectedComponent = connectToStore(Shop);
### ==> export default connectedComponent;