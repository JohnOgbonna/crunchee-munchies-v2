"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { toast } from "sonner";
import { useOrderContext } from "@/app/context/OrderContext";
import { shopContent } from "@/app/data/shopContent";
import { isSoldByKg } from "@/app/lib/itemPrice";
import { getQuantityLimits } from "@/app/lib/variants";
import { itemSizeVariation } from "@/app/typesAndInterfaces/orderTypes";

const stepButton = "h-12 flex-none flex items-center justify-center rounded-full text-2xl font-bold text-ink hover:bg-peach disabled:opacity-30 disabled:hover:bg-transparent transition-colors";

// Give this a key of the variant's id, so each size starts with its own quantity
const AddToCart = ({ variant }: { variant: itemSizeVariation }) => {
    const { orders, addOrder } = useOrderContext();
    const inCart = orders[variant.parentId]?.variations[variant.id]?.quantity ?? 0;
    const { minimum, maximum } = getQuantityLimits(variant);
    const lessMotion = useReducedMotion();
    const unit = isSoldByKg(variant) ? " kg" : "";

    // Text rather than a number, so the box can be empty while someone types
    const [typed, setTyped] = useState(String(inCart || minimum));
    const quantity = Number(typed);
    const soldOut = variant.isAvailable === false;
    const isValid = !soldOut && quantity >= minimum && quantity <= maximum;

    // The saved cart loads just after the page does, and can change from the cart panel
    useEffect(() => {
        setTyped(String(inCart || minimum));
    }, [inCart, minimum]);

    const clamp = (value: number) => Math.min(Math.max(value, minimum), maximum);

    // A number outside the limits is left as typed, with the reason shown, so nobody
    // orders an amount they didn't choose
    const limitMessage = soldOut ? null : quantity > maximum
        ? shopContent.maximumLabel(maximum, unit)
        : minimum > 1 || !isValid ? shopContent.minimumLabel(minimum, unit) : null;

    const handleSubmit = () => {
        if (!isValid) return;
        addOrder(variant.parentId, { variantId: variant.id, quantity });
        toast.success(inCart ? shopContent.updatedMessage : shopContent.addedMessage);
    };

    const unchanged = inCart > 0 && quantity === inCart;
    const buttonLabel = soldOut ? shopContent.soldOutLabel : unchanged ? shopContent.inCartLabel : inCart ? shopContent.updateLabel : shopContent.addLabel;

    return (
        <form
            noValidate
            className="mt-8 md:mt-6"
            onSubmit={(event) => {
                event.preventDefault();
                handleSubmit();
            }}
        >
            {/* The button sits beside the quantity wherever its text fits, and drops below on narrow screens */}
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-4">
                <div className="flex items-center rounded-full border-2 border-ink/20">
                    <button type="button" aria-label="One less" className={`${stepButton} ${unit ? "w-11" : "w-12"}`} disabled={quantity <= minimum} onClick={() => setTyped(String(clamp(quantity - 1)))}>
                        &minus;
                    </button>
                    <label className="flex items-baseline justify-center text-lg font-bold text-ink">
                        <span className="sr-only">{unit ? "Quantity in kg" : "Quantity"}</span>
                        <input
                            type="text"
                            inputMode="numeric"
                            value={typed}
                            aria-invalid={!isValid}
                            onChange={(event) => setTyped(event.target.value.replace(/\D/g, ""))}
                            onBlur={() => typed === "" && setTyped(String(minimum))}
                            className={`h-12 bg-transparent ${unit ? "w-9 text-right" : "w-12 text-center"}`}
                        />
                        {unit && <span aria-hidden="true" className="pl-1">{unit.trim()}</span>}
                    </label>
                    <button type="button" aria-label="One more" className={`${stepButton} ${unit ? "w-11" : "w-12"}`} disabled={quantity >= maximum} onClick={() => setTyped(String(clamp(quantity + 1)))}>
                        +
                    </button>
                </div>
                <motion.button
                    type="submit"
                    disabled={!isValid || unchanged}
                    whileTap={{ scale: lessMotion ? 1 : 0.97 }}
                    className="flex-1 min-w-max h-[52px] px-3 rounded-full font-bold text-paper bg-action hover:bg-action-hover disabled:bg-ink/15 disabled:text-ink transition-colors"
                >
                    {/* The minimum width stops the button jumping as its wording changes */}
                    <span className="inline-block min-w-[168px] whitespace-nowrap">
                        {buttonLabel}
                        {isValid && !unchanged && ` · $${(variant.price * quantity).toFixed(2).replace(".00", "")}`}
                    </span>
                </motion.button>
            </div>
            {limitMessage && <p role="status" className={`mt-2.5 text-sm font-semibold [@media(max-width:399px)]:text-center ${isValid ? "text-toast" : "text-danger"}`}>{limitMessage}</p>}
        </form>
    );
};

export default AddToCart;
