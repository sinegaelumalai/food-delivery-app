import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { motion } from "framer-motion";

export default function CartSidebar({
  isOpen,
  setIsOpen,
}) {
  const {
    cart,
    removeFromCart,
    increaseQty,
    decreaseQty,
  } = useContext(CartContext);

  const total = cart.reduce(
    (acc, item) =>
      acc + item.price * item.qty,
    0
  );

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40"
          onClick={() =>
            setIsOpen(false)
          }
        />
      )}

      <motion.div
        initial={{ x: "100%" }}
        animate={{
          x: isOpen ? 0 : "100%",
        }}
        transition={{
          duration: 0.4,
        }}
        className="fixed top-0 right-0 w-[350px] h-full bg-white shadow-2xl z-50 p-6 overflow-y-auto"
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">
            My Cart 🛒
          </h2>

          <button
            onClick={() =>
              setIsOpen(false)
            }
            className="text-xl"
          >
            ✖
          </button>
        </div>

        {/* Empty Cart */}
        {cart.length === 0 ? (
          <p className="text-gray-500">
            Your cart is empty
          </p>
        ) : (
          <>
            {cart.map((item) => (
              <div
                key={item.id}
                className="border-b py-4"
              >
                <div className="flex gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 rounded-lg object-cover"
                  />

                  <div className="flex-1">
                    <h3 className="font-bold">
                      {item.name}
                    </h3>

                    <p className="text-orange-500">
                      ₹{item.price}
                    </p>

                    {/* Quantity */}
                    <div className="flex items-center gap-3 mt-2">
                      <button
                        onClick={() =>
                          decreaseQty(
                            item.id
                          )
                        }
                        className="px-3 py-1 bg-gray-200 rounded"
                      >
                        -
                      </button>

                      <span>
                        {item.qty}
                      </span>

                      <button
                        onClick={() =>
                          increaseQty(
                            item.id
                          )
                        }
                        className="px-3 py-1 bg-gray-200 rounded"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={() =>
                      removeFromCart(
                        item.id
                      )
                    }
                    className="text-red-500"
                  >
                    ✖
                  </button>
                </div>
              </div>
            ))}

            {/* Total */}
            <div className="mt-8">
              <h3 className="text-xl font-bold">
                Total: ₹{total}
              </h3>

              <button className="w-full mt-4 bg-orange-500 text-white py-3 rounded-xl hover:scale-105 transition">
                Checkout
              </button>
            </div>
          </>
        )}
      </motion.div>
    </>
  );
}