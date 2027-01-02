const STORAGE_KEY = "theme";
const CHANGED = "themechange";
const DEVICE_IS_DARK = "(prefers-color-scheme: dark)";

// Runs before the page is drawn, so a dark visitor never sees a flash of light.
// Uses the visitor's own choice if they made one, otherwise the device's setting.
export const themeScript = `try {
  var choice = localStorage.getItem("${STORAGE_KEY}");
  document.documentElement.classList.toggle("dark", choice ? choice === "dark" : matchMedia("${DEVICE_IS_DARK}").matches);
} catch (e) {}`;

export const isDark = () => document.documentElement.classList.contains("dark");

// Browsers can block storage. The toggle then still works, but only until the next visit.
const readChoice = () => {
    try { return localStorage.getItem(STORAGE_KEY); } catch { return null; }
};

const show = (dark: boolean) => {
    document.documentElement.classList.toggle("dark", dark);
    window.dispatchEvent(new Event(CHANGED));
};

export const toggleTheme = () => {
    const dark = !isDark();
    try {
        // Switching back to what the device uses goes back to following the device
        if (dark === window.matchMedia(DEVICE_IS_DARK).matches) localStorage.removeItem(STORAGE_KEY);
        else localStorage.setItem(STORAGE_KEY, dark ? "dark" : "light");
    } catch { }
    show(dark);
};

// Follows the device, and a choice made in another tab, while the page is open
export const watchTheme = (onChange: () => void) => {
    const device = window.matchMedia(DEVICE_IS_DARK);
    const update = () => {
        const choice = readChoice();
        show(choice ? choice === "dark" : device.matches);
    };
    const handleStorage = ({ key }: StorageEvent) => {
        if (key === STORAGE_KEY || key === null) update();
    };
    const handleDevice = () => {
        if (!readChoice()) update();
    };

    window.addEventListener(CHANGED, onChange);
    window.addEventListener("storage", handleStorage);
    device.addEventListener("change", handleDevice);
    return () => {
        window.removeEventListener(CHANGED, onChange);
        window.removeEventListener("storage", handleStorage);
        device.removeEventListener("change", handleDevice);
    };
};
