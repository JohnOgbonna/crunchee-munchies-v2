import Image from "next/image";
import Link from "next/link";
import { chinChin750Hero as heroImage } from "../data/images";

export default function Hero() {
    return (
        <section className="bg-sand overflow-hidden">
            <div className="px-5 pt-10 pb-12 md:px-8 md:py-16 flex flex-col md:flex-row items-center justify-between gap-10 max-w-[1200px] mx-auto">
                <div className="md:max-w-[540px]">
                    <p className="text-sm font-semibold text-toast">Family owned in Calgary, Alberta</p>
                    <h1 className="mt-3 font-extrabold tracking-tight text-navy text-[2.5rem] leading-[1.08] lg:text-6xl lg:leading-[1.05]">
                        Chin-Chin. The Staple African Snack. Perfected.
                    </h1>
                    <p className="mt-5 text-lg leading-relaxed max-w-[440px]">
                        Crunchy, nutmeg-flavored bites made from our own carefully refined recipe.
                    </p>
                    <div className="mt-7 flex flex-wrap gap-3">
                        <Link href="/shop" className="px-7 py-3.5 font-bold rounded-full text-white bg-navy hover:bg-slate-700 transition-colors">
                            Shop now
                        </Link>
                        <Link href="/whereToFindUs" className="px-7 py-3.5 font-bold rounded-full text-navy border-2 border-navy hover:bg-navy hover:text-white transition-colors">
                            Find a store
                        </Link>
                    </div>
                </div>
                <div className="relative flex-none w-[320px] h-[340px] md:w-[360px] md:h-[440px] lg:w-[460px] lg:h-[500px] flex items-center justify-center">
                    <div className="absolute w-[310px] h-[310px] md:w-[350px] md:h-[350px] lg:w-[450px] lg:h-[450px] rounded-full bg-apricot" aria-hidden="true" />
                    <Image
                        src={heroImage}
                        alt="A 750g bag of Crunchee Munchies chin-chin"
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
