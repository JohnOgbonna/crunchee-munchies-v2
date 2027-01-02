import Image from "next/image";
import Link from "next/link";
import { homeContent } from "../data/homeContent";

const { title, description, link, image } = homeContent.about;

export default function AboutUsHome() {
    return (
        <section className="bg-sand">
            <div className="px-5 py-14 md:px-8 md:py-20 grid md:grid-cols-2 items-center gap-8 md:gap-14 max-w-[1200px] mx-auto">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                    <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="object-cover"
                    />
                </div>
                <div>
                    <h2 className="font-extrabold tracking-tight text-navy text-3xl md:text-4xl">{title}</h2>
                    <p className="mt-4 text-lg leading-relaxed max-w-[520px]">
                        {description}
                    </p>
                    <Link href={link.href} className="inline-block mt-6 font-bold text-navy underline underline-offset-4 hover:text-toast">
                        {link.label}
                    </Link>
                </div>
            </div>
        </section>
    );
}
