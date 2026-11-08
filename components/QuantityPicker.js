"use client";
import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { updateQuantity } from "@/redux/cart/cartSlice";

const stepButton =
  "flex size-11 cursor-pointer items-center justify-center text-lg transition-colors duration-300 ease-luxe hover:bg-line active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent";

export default function QuantityPicker({ id, initialQty = 1 }) {
  const [qty, setQty] = useState(initialQty);
  const dispatch = useDispatch();

  // Sync with Redux if initialQty changes
  useEffect(() => {
    setQty(initialQty);
  }, [initialQty]);

  const updateQty = (val) => {
    const newQty = Math.max(1, val);
    setQty(newQty);

    dispatch(updateQuantity({ id, quantity: newQty }));
  };

  return (
    <div className="flex w-max items-center rounded-sm border border-line bg-white" role="group" aria-label="Quantity">
      <button
        type="button"
        onClick={() => updateQty(qty - 1)}
        className={stepButton}
        disabled={qty === 1}
        aria-label="Decrease quantity"
      >
        −
      </button>

      <span className="title-3 min-w-10 text-center" aria-live="polite">
        {qty}
      </span>

      <button
        type="button"
        onClick={() => updateQty(qty + 1)}
        className={stepButton}
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}
