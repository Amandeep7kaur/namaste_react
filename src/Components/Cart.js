import { useSelector } from "react-redux";

const Cart = () => {
    const cartItems = useSelector((store) => store.cart.items);
    return (
       <div className="cart text-2xl font-bold text-black">Cart</div>
    )
}
export default Cart;