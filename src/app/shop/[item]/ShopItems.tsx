"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Toaster } from "sonner";
import Reveal, { MotionSettings } from "@/app/components/supporting_components/reveal";
import AddToCart from "@/app/components/supporting_components/shop/addToCart";
import InCart from "@/app/components/supporting_components/shop/inCart";
import ItemImage from "@/app/components/supporting_components/shop/itemImage";
import ItemVariationSelector from "@/app/components/supporting_components/shop/itemVariationSelector";
import SuggestedItems from "@/app/components/supporting_components/shop/suggestedItems";
import { shopContent } from "@/app/data/shopContent";
import { getVariantPriceLabel } from "@/app/lib/itemPrice";
import { getVariantName } from "@/app/lib/variants";
import { item } from "@/app/typesAndInterfaces/orderTypes";

const { backLink, pickupOnlyLabel } = shopContent;

const ShopItem = ({ item, otherItems }: { item: item; otherItems: item[] }) => {
  const variantId = useSearchParams().get("variant");
  const variants = item.size_variants ?? [];
  // Links without a size, such as "Edit" in the cart, open on the first one in stock
  const selected = variants.find(({ id }) => id === variantId) ?? variants.find(({ isAvailable }) => isAvailable) ?? variants[0];
  const photo = selected?.url || item.heroImage;

  return (
    <div className="text-slate-700">
      <MotionSettings>
        <Toaster richColors position="top-center" closeButton />
        <div className="px-5 pt-5 md:px-8 md:pt-8 max-w-[1200px] mx-auto">
          <Link href={backLink.href} className="inline-flex items-center gap-1.5 py-1 font-semibold text-navy hover:text-toast transition-colors">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="15 18 9 12 15 6" />
            </svg>
            {backLink.label}
          </Link>

          <div className="mt-3 md:mt-5 grid md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:grid-cols-2 items-start gap-7 md:gap-8 lg:gap-16">
            <div className="relative h-[320px] md:h-[440px] lg:h-[540px] rounded-2xl overflow-hidden bg-sand flex items-center justify-center md:sticky md:top-24">
              <div className="absolute w-[270px] h-[270px] md:w-[280px] md:h-[280px] lg:w-[430px] lg:h-[430px] rounded-full bg-apricot" aria-hidden="true" />
              {/* A new photo slides in from the left as the old one leaves to the right. Options that share a photo keep it still. */}
              <AnimatePresence>
                <motion.div
                  key={photo}
                  className="absolute inset-5 lg:inset-8"
                  initial={{ opacity: 0.5, scale: 0.95, x: -50 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.95, x: 50 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                >
                  <ItemImage
                    item={{ ...item, name: selected ? `${item.name}, ${getVariantName(selected)}` : item.name, heroImage: photo }}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    priority
                    className="w-full h-full object-contain drop-shadow-xl"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <Reveal y={24}>
              <h1 className="font-extrabold tracking-tight text-navy text-[2rem] leading-[1.1] lg:text-5xl lg:leading-[1.08]">{item.name}</h1>
              {selected && (
                <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
                  <p className="text-2xl font-bold text-navy">{getVariantPriceLabel(selected)}</p>
                  {selected.savings && <p className="px-3 py-1 rounded-full text-sm font-bold text-white bg-toast">{shopContent.savingsLabel(selected.savings)}</p>}
                  {selected.pickupOnly && <p className="px-3 py-1 rounded-full text-sm font-bold text-navy bg-apricot">{pickupOnlyLabel}</p>}
                </div>
              )}
              <p className="mt-4 text-lg leading-relaxed">{item.description}</p>

              {variants.length > 1 && <ItemVariationSelector variations={variants} selected={selected} />}
              {selected && (
                <>
                  <p className="mt-4 leading-relaxed">{selected.description}</p>
                  <AddToCart key={selected.id} variant={selected} />
                </>
              )}
              <InCart item={item} />
            </Reveal>
          </div>
        </div>

        <SuggestedItems items={otherItems} />
      </MotionSettings>
    </div>
  );
};

export default ShopItem;
