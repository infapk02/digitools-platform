import CartCard from "./CartCard";

const CartContainer = ({ cartItems, setCartItems }) => {
  const totalPrice = cartItems.reduce((total, item) => total + item.price, 0);

  const handleRemoveItem = (id) => {
    const remainingItem = cartItems.filter((item) => item.id !== id);
    setCartItems(remainingItem);
  };

  const handleCheckout = () => {
    setCartItems([]);
  };

  return (
    <div className="w-4xl mx-auto mt-10 rounded-lg h-fit p-6 border-2 border-gray-200">
      <h3 className="text-2xl font-medium">Your Cart</h3>

      {/* cartContainer */}
      <div className="grid grid-cols-1 gap-5 mt-10">
        {/* cart card */}
        {cartItems.map((cartItem, index) => (
          <CartCard key={index} cartItem={cartItem} handleRemoveItem={handleRemoveItem} />
        ))}
      </div>
      {/* total cart price */}
      <div className="flex justify-between mt-4">
        <p className="text-2xl text-gray-500">Total:</p>
        <p className="text-2xl text-gray-600">${totalPrice}</p>
      </div>
      <div>
        <button
          onClick={handleCheckout}
          className="bg-linear-to-r from-purple-700 to-purple-500 capitalize w-full py-2.5 rounded-full font-medium text-white mt-4 cursor-pointer"
        >
          Proceed to checkout
        </button>
      </div>
    </div>
  );
};

export default CartContainer;
