import { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { shopContent } from "@/app/data/shopContent";
import { siteInfo } from "@/app/data/siteInfo";
import { getCachedItems } from "@/app/lib/fetchItems";
import Loading from "../loading";
import ShopItem from "./ShopItems";

// Always load the latest prices and options, never a saved copy
export const dynamic = "force-dynamic";

interface ShopItemPageProps {
  params: { item: string };
}

export async function generateMetadata({ params }: ShopItemPageProps): Promise<Metadata> {
  const item = (await getCachedItems())[params.item];
  return item ? { title: `${item.name} | ${siteInfo.name}`, description: item.description } : {};
}

export default async function ShopItemPage({ params }: ShopItemPageProps) {
  const items = await getCachedItems();
  const item = items[params.item];
  if (!item) {
    return (
      <div className="px-5 py-24 text-center text-slate-700">
        <h1 className="font-extrabold tracking-tight text-navy text-3xl md:text-4xl">{shopContent.notFoundTitle}</h1>
        <Link href={shopContent.backLink.href} className="mt-6 inline-block px-7 py-3.5 font-bold rounded-full text-white bg-navy hover:bg-slate-700 transition-colors">
          {shopContent.backLink.label}
        </Link>
      </div>
    );
  }

  const otherItems = Object.values(items)
    .filter(({ id }) => id !== item.id)
    .sort((a, b) => (a.listOrder ?? Infinity) - (b.listOrder ?? Infinity));

  return (
    <Suspense fallback={<Loading message="Loading Item" />}>
      <ShopItem item={item} otherItems={otherItems} />
    </Suspense>
  );
}
