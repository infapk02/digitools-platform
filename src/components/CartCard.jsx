const CartCard = ({ cartItem, handleRemoveItem }) => {
  return (
    <div className="p-4 bg-gray-200 flex justify-between items-center rounded-lg">
      {/* left */}
      <div className="flex gap-2 items-center">
        {/* logo */}
        <div className="w-12 h-12 bg-white rounded-full flex justify-center items-center">
          <img src={cartItem.icon} alt="" />
        </div>

        <div>
          <h3 className="text-xl capitalize font-medium">{cartItem.name}</h3>
          <p className="text-base text-gray-500">${cartItem.price}</p>
        </div>
      </div>
      {/* right */}
      <div>
        <p onClick={() => handleRemoveItem(cartItem.id)} className="text-base text-red-400 font-medium cursor-pointer">
          Remove
        </p>
      </div>
    </div>
  );
};

export default CartCard;
