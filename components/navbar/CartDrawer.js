"use client";

import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Cancel01Icon,
  MinusSignIcon,
  PlusSignIcon,
  Delete02Icon,
} from "@hugeicons/core-free-icons";
import { removeItem, updateQuantity } from "@/redux/cart/cartSlice";
import Button from "@/components/ui/Button";
import IconButton from "@/components/navbar/IconButton";

const stepperButton =
  "grid size-8 cursor-pointer place-items-center transition-colors duration-300 ease-luxe hover:text-gold";

/** Slide-in cart. Cart logic is unchanged; only structure and styling differ. */
const CartDrawer = ({ open, onClose }) => {
  const router = useRouter();
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const totalPrice = useSelector((state) => state.cart.totalPrice);
  const totalQuantity = useSelector((state) => state.cart.totalQuantity);

  const safeCart = Array.isArray(cartItems) ? cartItems : [];

  const increaseQty = (id) => {
    const item = safeCart.find((item) => item.id === id);
    if (item) dispatch(updateQuantity({ id, quantity: item.quantity + 1 }));
  };

  const decreaseQty = (id) => {
    const item = safeCart.find((item) => item.id === id);
    if (item && item.quantity > 1) {
      dispatch(updateQuantity({ id, quantity: item.quantity - 1 }));
    } else if (item && item.quantity === 1) {
      dispatch(removeItem(id));
    }
  };

  const removeItemFromCart = (id) => dispatch(removeItem(id));

  const handleCheckout = () => {
    localStorage.setItem("checkoutProduct", JSON.stringify(safeCart));
    onClose();
    router.push("/checkout");
  };

  return (
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className={`fixed inset-0 z-30 bg-ink/40 backdrop-blur-sm transition-opacity duration-500 ease-luxe ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Drawer */}
      <aside
        role="dialog"
        aria-label="Shopping cart"
        aria-hidden={!open}
        inert={!open}
        className={`fixed top-0 right-0 z-40 flex h-dvh w-full flex-col border-l border-line bg-cream transition-transform duration-500 ease-luxe sm:max-w-md ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-line px-4 py-4 md:px-6">
          <h2 className="heading-4 flex items-center gap-3">
            Cart
            <span className="caption-4 grid h-6 min-w-6 place-items-center rounded-full bg-ink px-2 text-cream">
              {totalQuantity}
            </span>
          </h2>
          <IconButton label="Close cart" onClick={onClose}>
            <HugeiconsIcon icon={Cancel01Icon} size={22} />
          </IconButton>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-4 py-6 md:px-6">
          {safeCart.length === 0 ? (
            <div className="mt-16 flex flex-col items-center gap-6 text-center">
              <p className="heading-4">Your cart is empty</p>
              <p className="body-6 text-muted">Pieces you add will wait for you here.</p>
              <Button onClick={onClose}>Continue shopping</Button>
            </div>
          ) : (
            <ul className="flex flex-col gap-6">
              {safeCart.map((item) => (
                <li key={item.id} className="flex gap-4 border-b border-line pb-6">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-28 w-20 shrink-0 rounded-sm bg-line object-cover object-top"
                  />
                  <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <h3 className="title-3 line-clamp-2">{item.title}</h3>
                    <p className="flex items-baseline gap-2 text-sm">
                      <span>Rs. {item.price}</span>
                      {item.compareAtPrice > item.price && (
                        <span className="text-xs text-muted line-through">
                          Rs. {item.compareAtPrice}
                        </span>
                      )}
                    </p>
                    <div className="mt-auto flex items-center gap-4 pt-2">
                      <div className="flex items-center rounded-sm border border-line bg-white">
                        <button
                          className={stepperButton}
                          onClick={() => decreaseQty(item.id)}
                          aria-label={`Decrease quantity of ${item.title}`}
                        >
                          <HugeiconsIcon icon={MinusSignIcon} size={14} />
                        </button>
                        <span className="title-4 min-w-6 text-center">{item.quantity}</span>
                        <button
                          className={stepperButton}
                          onClick={() => increaseQty(item.id)}
                          aria-label={`Increase quantity of ${item.title}`}
                        >
                          <HugeiconsIcon icon={PlusSignIcon} size={14} />
                        </button>
                      </div>
                      <button
                        className="cursor-pointer text-muted transition-colors duration-300 ease-luxe hover:text-ink"
                        onClick={() => removeItemFromCart(item.id)}
                        aria-label={`Remove ${item.title}`}
                      >
                        <HugeiconsIcon icon={Delete02Icon} size={18} />
                      </button>
                    </div>
                  </div>
                  <p className="title-4 shrink-0">Rs. {item.price * item.quantity}</p>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {safeCart.length > 0 && (
          <div className="flex flex-col gap-4 border-t border-line bg-white px-4 py-4 md:px-6 md:py-6">
            <div className="flex items-start justify-between">
              <div className="flex flex-col">
                <span className="title-4">Estimated total</span>
                <p className="caption-4 text-muted">Taxes & shipping calculated at checkout</p>
              </div>
              <span className="heading-4">Rs. {totalPrice.toLocaleString()}</span>
            </div>
            <Button full onClick={handleCheckout}>
              Check out
            </Button>
          </div>
        )}
      </aside>
    </>
  );
};

export default CartDrawer;
