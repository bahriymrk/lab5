import { useEffect, useState } from 'react';

function getSystemInfo() {
    return {
        userAgent: navigator.userAgent,
        platform: navigator.platform,
        language: navigator.language,
        languages: navigator.languages,
        cookieEnabled: navigator.cookieEnabled,
        online: navigator.onLine,
        vendor: navigator.vendor,
        appName: navigator.appName,
        appVersion: navigator.appVersion,
        product: navigator.product,
        hardwareConcurrency: navigator.hardwareConcurrency,
        maxTouchPoints: navigator.maxTouchPoints,
        deviceMemory: navigator.deviceMemory ?? 'Недоступно',
        screenWidth: screen.width,
        screenHeight: screen.height,
        colorDepth: screen.colorDepth,
        pixelDepth: screen.pixelDepth,
        windowWidth: window.innerWidth,
        windowHeight: window.innerHeight,
        devicePixelRatio: window.devicePixelRatio,
        timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone
    };
}

function readStorage() {
    localStorage.setItem('systemInfo', JSON.stringify(getSystemInfo()));
    const data = {};
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        const value = localStorage.getItem(key);
        try {
            data[key] = JSON.parse(value);
        } catch {
            data[key] = value;
        }
    }
    return data;
}

function Footer() {
    const [storageData, setStorageData] = useState({});
    useEffect(() => {
        setStorageData(readStorage());
    }, []);
    return (
        <footer className="mx-auto mt-8 max-w-5xl rounded-2xl border border-slate-200
            bg-white p-6 text-center shadow-md dark:border-slate-600 dark:bg-slate-800">
            <p>&copy; 2026 Багрій Маркіян</p>
            <h2 className="mt-4 text-xl font-semibold">Інформація з localStorage</h2>
            <pre className="mt-3 whitespace-pre-wrap break-all rounded-xl bg-slate-100
                p-4 text-left text-xs dark:bg-slate-700">
                {JSON.stringify(storageData, null, 2)}
            </pre>
        </footer>
    );
}
export default Footer;
