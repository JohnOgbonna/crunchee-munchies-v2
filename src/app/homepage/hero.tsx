import Image from "next/image";
import Link from "next/link";
import { homeContent } from "../data/homeContent";

const { eyebrow, title, description, primaryLink, secondaryLink, image } = homeContent.hero;

export default function Hero() {
    return (
        <section className="bg-sand overflow-hidden">
            <div className="px-5 pt-10 pb-12 md:px-8 md:py-16 flex flex-col md:flex-row items-center justify-between gap-10 max-w-[1200px] mx-auto">
                <div className="md:max-w-[540px]">
                    <p className="text-sm font-semibold text-toast">{eyebrow}</p>
                    <h1 className="mt-3 font-extrabold tracking-tight text-navy text-[2.5rem] leading-[1.08] lg:text-6xl lg:leading-[1.05]">
                        {title}
                    </h1>
                    <p className="mt-5 text-lg leading-relaxed max-w-[440px]">
                        {description}
                    </p>
                    <div className="mt-7 flex flex-wrap gap-3">
                        <Link href={primaryLink.href} className="px-7 py-3.5 font-bold rounded-full text-white bg-navy hover:bg-slate-700 transition-colors">
                            {primaryLink.label}
                        </Link>
                        <Link href={secondaryLink.href} className="px-7 py-3.5 font-bold rounded-full text-navy border-2 border-navy hover:bg-navy hover:text-white transition-colors">
                            {secondaryLink.label}
                        </Link>
                    </div>
                </div>
                <div className="relative flex-none w-[320px] h-[340px] md:w-[360px] md:h-[440px] lg:w-[460px] lg:h-[500px] flex items-center justify-center">
                    <div className="absolute w-[310px] h-[310px] md:w-[350px] md:h-[350px] lg:w-[450px] lg:h-[450px] rounded-full bg-apricot" aria-hidden="true" />
                    <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        priority
                        sizes="(min-width: 1024px) 460px, 360px"
                        className="object-contain rotate-3 drop-shadow-xl"
                    />
                </div>
            </div>
        </section>
    );
}
