import { ShoppingCart } from "lucide-react";

const Navbar = ({ cartItems }) => {
  const navItems = [
    {
      id: 1,
      label: "Products",
      link: "#products",
    },
    {
      id: 2,
      label: "Features",
      link: "#features",
    },
    {
      id: 3,
      label: "Pricing",
      link: "#pricing",
    },
    {
      id: 4,
      label: "Testimonials",
      link: "#testimonials",
    },
    {
      id: 5,
      label: "FAQ",
      link: "#faq",
    },
  ];

  return (
    <>
      <nav className="w-full h-20 shadow fixed top-0 left-0 z-50 bg-white">
        <div className="max-w-7xl mx-auto h-full flex justify-between items-center">
          {/* logo */}
          <div className="flex-1">
            <h2 className="text-3xl font-bold bg-linear-to-r from-purple-700 to-purple-600 bg-clip-text text-transparent cursor-pointer">
              DigiTools
            </h2>
          </div>

          {/* links */}
          <ul className="flex gap-4 flex-1">
            {navItems.map((navItem) => (
              <li key={navItem.id}>
                <a href={navItem.link} className="text-lg">
                  {navItem.label}
                </a>
              </li>
            ))}
          </ul>

          {/* buttons */}
          <div className="flex-1 flex justify-end items-center">
            <div className="relative p-4">
              <ShoppingCart size={28} />
              {cartItems.length > 0 && (
                <div className="w-5 h-5 rounded-full bg-red-500 text-white flex justify-center items-center text-xs absolute top-2 right-2">
                  {cartItems.length}
                </div>
              )}
            </div>

            <div className="flex">
              <button className="capitalize text-lg font-medium cursor-pointer px-6 py-1.5">login</button>

              <button className="capitalize text-lg font-medium cursor-pointer px-6 py-1.5 bg-linear-to-r from-purple-800 to-purple-600 text-white rounded-full">
                get started
              </button>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
