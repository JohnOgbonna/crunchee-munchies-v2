'use client'
import { clearAdminSession } from "@/app/lib/auth/adminSession";


const SignOut = () => {
    setTimeout(() => {
        clearAdminSession();
        window.location.href = '/admin';
    }, 700);
    return (
        <div className="flex flex-col items-center justify-center min-h-screen text-ink">
            <h1 className="text-2xl font-bold mb-4">Signing Out...</h1>
        </div>
    );
};
export default SignOut