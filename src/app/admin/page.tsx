import Link from "next/link";
import LoginForm from "../components/admin/loginForm";
import Reveal from "../components/supporting_components/reveal";
import { adminLoginContent } from "../data/adminContent";
import { siteInfo } from "../data/siteInfo";

const { title, backLink } = adminLoginContent;

export default function AdminLogin() {
    return (
        <div className="min-h-[calc(100svh-7rem)] px-3 flex flex-col items-center justify-center text-copy">
            <Reveal y={40} className="w-full max-w-[440px] p-6 md:p-10 rounded-2xl bg-background dark:bg-sand">
                <p className="text-sm font-semibold text-toast">{siteInfo.name}</p>
                <h1 className="mt-2 text-3xl md:text-4xl font-extrabold tracking-tight text-ink">{title}</h1>
                <LoginForm />
            </Reveal>
            <Link href={backLink.href} className="mt-6 py-1 font-semibold text-ink underline underline-offset-4 hover:text-toast transition-colors">
                {backLink.label}
            </Link>
        </div>
    );
}
