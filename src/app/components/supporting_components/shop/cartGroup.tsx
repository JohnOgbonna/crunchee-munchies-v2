import Link from "next/link";
import { useOrderContext } from "@/app/context/OrderContext";
import { cartContent, shopContent } from "@/app/data/shopContent";
import { getVariantPriceLabel, isSoldByKg } from "@/app/lib/itemPrice";
import { getQuantityLimits, getVariantName } from "@/app/lib/variants";
import { item, itemId } from "@/app/typesAndInterfaces/orderTypes";
import CloseIcon from "../icons/close";
import ItemImage from "./itemImage";

const stepButton = "w-10 h-10 flex-none flex items-center justify-center rounded-full text-xl font-bold hover:bg-peach disabled:opacity-30 disabled:hover:bg-transparent transition-colors";

// One product in the cart, with each size and flavor of it that was added
const CartGroup = ({ id, item, onClose }: { id: itemId; item?: item; onClose: () => void }) => {
    const { orders, addOrder, removeOrder, clearItemVariation } = useOrderContext();
    const saved = orders[id]?.variations ?? {};
    const lines = (item?.size_variants ?? [])
        .filter((variant) => saved[variant.id])
        .map((variant) => ({ variant, quantity: saved[variant.id].quantity }));

    // A saved cart can hold something that's since been taken off the shop
    if (!item || lines.length === 0) {
        return (
            <section className="p-4 rounded-2xl bg-sand flex items-center justify-between gap-3">
                <p>{cartContent.unavailableLabel}</p>
                <button type="button" onClick={() => removeOrder(id)} className="font-bold text-navy underline underline-offset-4">{cartContent.removeLabel}</button>
            </section>
        );
    }

    const total = lines.reduce((sum, { variant, quantity }) => sum + variant.price * quantity, 0);

    return (
        <section aria-label={item.name} className="p-4 rounded-2xl bg-sand">
            <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-lg font-bold text-navy leading-snug">{item.name}</h3>
                <Link href={`/shop/${id}?variant=${lines[0].variant.id}`} onClick={onClose} aria-label={`${cartContent.editLabel} ${item.name}`} className="flex-none text-sm font-bold text-toast underline underline-offset-4 hover:text-navy transition-colors">
                    {cartContent.editLabel}
                </Link>
            </div>

            <ul className="mt-1 divide-y divide-navy/15">
                {lines.map(({ variant, quantity }) => {
                    const name = getVariantName(variant);
                    const { minimum, maximum } = getQuantityLimits(variant);
                    const soldOut = variant.isAvailable === false;
                    const setQuantity = (value: number) =>
                        addOrder(id, { variantId: variant.id, quantity: Math.min(Math.max(value, minimum), maximum) });

                    return (
                        <li key={variant.id} className="py-3.5 flex gap-3">
                            <ItemImage item={{ ...item, name, heroImage: variant.url || item.heroImage }} sizes="56px" className="flex-none w-14 h-16 object-contain" />
                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between gap-3 font-bold text-navy leading-snug">
                                    <p>{name}</p>
                                    <p>${(variant.price * quantity).toFixed(2)}</p>
                                </div>
                                <p className={`text-sm ${soldOut ? "font-semibold text-red-700" : ""}`}>{soldOut ? shopContent.soldOutLabel : getVariantPriceLabel(variant)}</p>
                                <div className="mt-2 flex items-center justify-between">
                                    <div className="flex items-center rounded-full border-2 border-navy/20 text-navy">
                                        <button type="button" aria-label={`One less ${name}`} className={stepButton} disabled={soldOut || quantity <= minimum} onClick={() => setQuantity(quantity - 1)}>&minus;</button>
                                        <span aria-live="polite" className="min-w-[2rem] text-center font-bold whitespace-nowrap">{quantity}{isSoldByKg(variant) && " kg"}</span>
                                        <button type="button" aria-label={`One more ${name}`} className={stepButton} disabled={soldOut || quantity >= maximum} onClick={() => setQuantity(quantity + 1)}>+</button>
                                    </div>
                                    <button type="button" aria-label={`${cartContent.removeLabel} ${name}`} onClick={() => clearItemVariation(id, variant.id)} className="p-2.5 -mr-2.5 rounded-full text-navy hover:bg-peach transition-colors">
                                        <CloseIcon size={18} />
                                    </button>
                                </div>
                            </div>
                        </li>
                    );
                })}
            </ul>

            <p className="pt-3 border-t-2 border-navy/20 flex justify-between text-lg font-bold text-navy">
                <span>{cartContent.totalLabel}</span>
                <span>${total.toFixed(2)}</span>
            </p>
            <Link href={`/order?item=${id}`} onClick={onClose} className="mt-3 block py-3.5 rounded-full text-center font-bold text-white bg-navy hover:bg-slate-700 transition-colors">
                {shopContent.completeOrderLabel}
            </Link>
        </section>
    );
};

export default CartGroup;
