import Image from "next/image";
import Link from "next/link";
import { teamPhoto } from "../data/images";

export default function AboutUsHome() {
    return (
        <section className="bg-sand">
            <div className="px-5 py-14 md:px-8 md:py-20 grid md:grid-cols-2 items-center gap-8 md:gap-14 max-w-[1200px] mx-auto">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                    <Image
                        src={teamPhoto}
                        alt="Four people in Crunchee Munchies shirts behind a market table of chin-chin"
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="object-cover"
                    />
                </div>
                <div>
                    <h2 className="font-extrabold tracking-tight text-navy text-3xl md:text-4xl">We&apos;re a family owned company</h2>
                    <p className="mt-4 text-lg leading-relaxed max-w-[520px]">
                        We believe we make the best chin&#8209;chin in the world, and we want to share it with you, and then with the world!
                        Our special recipe, refined to perfection, has earned rave customer reviews. We&apos;re based in Calgary, Alberta,
                        and we&apos;re growing.
                    </p>
                    <Link href="/about" className="inline-block mt-6 font-bold text-navy underline underline-offset-4 hover:text-toast">
                        Read our story
                    </Link>
                </div>
            </div>
        </section>
    );
}
