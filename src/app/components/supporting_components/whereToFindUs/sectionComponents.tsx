import Image from "next/image";
import { whereToFindUsContent } from "@/app/data/whereToFindUsContent";
import { Seller } from "@/app/typesAndInterfaces/whereToFindUsTypes";

const { directionsLabel } = whereToFindUsContent;

const StoreDetails = ({ seller }: { seller: Seller }) => (
    <>
        <ul className="divide-y divide-ink/15 border-y border-ink/15">
            {seller.locations.map(({ address, googleMapsLink }) => (
                <li key={address} className="py-3.5 flex items-center justify-between gap-4">
                    <span className="leading-snug">{address}</span>
                    <a
                        href={googleMapsLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${directionsLabel}: ${seller.title}, ${address}`}
                        className="flex-none px-4 py-2.5 rounded-full text-sm font-bold text-paper bg-action hover:bg-action-hover transition-colors"
                    >
                        {directionsLabel}
                    </a>
                </li>
            ))}
        </ul>
        <a href={seller.link} target="_blank" rel="noopener noreferrer" className="inline-block mt-4 py-1 font-bold text-ink underline underline-offset-4 hover:text-toast transition-colors">
            {seller.linkLabel}
        </a>
    </>
);

export const PremiumSeller = ({ seller, description }: { seller: Seller; description: string }) => (
    <div className="rounded-2xl overflow-hidden bg-honey grid md:grid-cols-2">
        <div className="grid grid-cols-2 gap-1 h-[250px] md:h-full md:min-h-[420px]">
            {seller.images.map((image, index) => (
                <div key={image} className="relative">
                    <Image src={image} alt={index === 0 ? `Our chin-chin on the shelf at ${seller.title}` : ""} fill priority sizes="(min-width: 1200px) 300px, (min-width: 768px) 25vw, 50vw" className="object-cover" />
                </div>
            ))}
        </div>
        <div className="p-5 md:p-8 lg:p-12 md:self-center">
            <h2 className="font-extrabold tracking-tight text-ink text-2xl md:text-3xl lg:text-4xl">{seller.title}</h2>
            <p className="mt-3 mb-5 text-lg leading-relaxed">{description}</p>
            <StoreDetails seller={seller} />
        </div>
    </div>
);

export const SupplyToSeller = ({ seller }: { seller: Seller }) => (
    <div className="h-full rounded-2xl overflow-hidden bg-sand">
        <div className="relative aspect-[4/3]">
            <Image src={seller.images[0]} alt={seller.title} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-top" />
        </div>
        <div className="p-5 md:p-6">
            <h3 className="mb-3 text-xl md:text-2xl font-bold text-ink leading-snug">{seller.title}</h3>
            <StoreDetails seller={seller} />
        </div>
    </div>
);
