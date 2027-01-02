'use client';

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { signInAdmin } from "@/app/actions/signInAdmin";
import { adminLoginContent } from "@/app/data/adminContent";
import { hasAdminSession, saveAdminSession } from "@/app/lib/auth/adminSession";

const { emailLabel, passwordLabel, showPasswordLabel, hidePasswordLabel, rememberLabel, signInLabel, signingInLabel, errors } = adminLoginContent;
const DASHBOARD = "/admin/dashboard";
const inputStyle = "mt-1.5 w-full px-4 py-3 rounded-xl border-2 border-ink/15 bg-paper text-base text-ink outline-none focus:border-ink transition-colors";

export default function LoginForm() {
    const router = useRouter();
    const [error, setError] = useState("");
    const [isSigningIn, setIsSigningIn] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    // Someone who is already signed in doesn't need this page
    useEffect(() => {
        if (hasAdminSession()) router.replace(DASHBOARD);
    }, [router]);

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        setError("");
        setIsSigningIn(true);
        try {
            const result = await signInAdmin({ email: String(form.get("email")), password: String(form.get("password")) });
            if (result.token) {
                saveAdminSession(result.token, form.has("remember"));
                return router.push(DASHBOARD); // stays on "Signing in..." until the dashboard opens
            }
            setError(result.error ?? errors.failed);
        } catch {
            setError(errors.failed);
        }
        setIsSigningIn(false);
    };

    return (
        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div>
                <label htmlFor="email" className="font-bold text-ink">{emailLabel}</label>
                <input id="email" name="email" type="email" autoComplete="username" required className={inputStyle} />
            </div>
            <div>
                <label htmlFor="password" className="font-bold text-ink">{passwordLabel}</label>
                <div className="relative">
                    <input id="password" name="password" type={showPassword ? "text" : "password"} autoComplete="current-password" required className={`${inputStyle} pr-20`} />
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={`${showPassword ? hidePasswordLabel : showPasswordLabel} password`}
                        className="absolute right-1.5 top-1.5 bottom-0 px-3 text-sm font-bold text-toast hover:text-ink transition-colors"
                    >
                        {showPassword ? hidePasswordLabel : showPasswordLabel}
                    </button>
                </div>
            </div>
            <label className="w-fit py-1 flex items-center gap-3 cursor-pointer">
                <input name="remember" type="checkbox" className="w-5 h-5 accent-action" />
                {rememberLabel}
            </label>
            {error && <p role="alert" className="font-semibold text-danger">{error}</p>}
            <button type="submit" disabled={isSigningIn} className="w-full px-7 py-4 rounded-full text-lg font-bold text-paper bg-action hover:bg-action-hover disabled:opacity-60 transition-colors">
                {isSigningIn ? signingInLabel : signInLabel}
            </button>
        </form>
    );
}
