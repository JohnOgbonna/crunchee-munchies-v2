import { useSyncExternalStore } from "react";
import { isDark, toggleTheme, watchTheme } from "@/app/lib/theme";

// Shows what it switches to: a moon in light mode, a sun in dark mode
const ThemeToggle = () => {
    const dark = useSyncExternalStore(watchTheme, isDark, () => false);

    return (
        <button type="button" onClick={toggleTheme} aria-label="Dark mode" aria-pressed={dark} className="p-2 lg:p-2.5 rounded-full hover:bg-ink/10 transition-colors">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path className="dark:hidden" d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
                <g className="hidden dark:block">
                    <circle cx="12" cy="12" r="4.5" />
                    <path d="M12 1.5v2M12 20.5v2M4.6 4.6 6 6M18 18l1.4 1.4M1.5 12h2M20.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" />
                </g>
            </svg>
        </button>
    );
};

export default ThemeToggle;
