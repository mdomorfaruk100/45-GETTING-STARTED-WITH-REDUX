# 45-6 create store use react redux provider

## createStore() method of 'redux' is used to create store in redux. 1st param is reducer function. 2nd param is optional. This is initial state. createStore() method return a store object.

### ==> import {createStore} from 'redux';
### ==> export const store = createStore(cartReducer);

## For connection redux with our react application we will add main component as child of the Provider component. And Provider component has a store={} props. In this props we will pass our store.

### ==> import { Provider } from 'react-redux'
### ==> import { store } from './redux/store/store.js'

### ==> createRoot(document.getElementById('root')).render(
### ==>   <Provider store={store }>
### ==>     <App />
### ==>   </Provider>
### ==> )