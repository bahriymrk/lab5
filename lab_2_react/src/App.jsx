import { useEffect, useState } from 'react';
import Header from './components/Header';
import Objective from './components/Objective';
import Experience from './components/Experience';
import Education from './components/Education';
import Skills from './components/Skills';
import Communication from './components/Communication';
import Leadership from './components/Leadership';
import References from './components/References';
import Footer from './components/Footer';

import Reviews from './components/Reviews';
import ContactForm from './components/ContactForm';

function getTimeTheme() {
    const hours = new Date().getHours();
    return hours >= 7 && hours < 21 ? 'light' : 'dark';
}

function App() {
    const [theme, setTheme] = useState(getTimeTheme);
    useEffect(() => {
        let timeTheme = getTimeTheme();
        setTheme(timeTheme);
        const timer = setInterval(() => {
            const next = getTimeTheme();
            if (next !== timeTheme) {
                timeTheme = next;
                setTheme(next);
            }
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    function toggleTheme() {
        setTheme(current => current === 'dark' ? 'light' : 'dark');
    }

    return (
        <div className={theme === 'dark' ? 'dark' : ''}>
        <div className="min-h-screen bg-slate-100 px-4 py-6 text-slate-800
            md:py-10 dark:bg-slate-900 dark:text-slate-100">
            <Header theme={theme} onToggleTheme={toggleTheme} />
            <main className="mx-auto mt-6 grid max-w-5xl grid-cols-1 gap-5 lg:grid-cols-2">
                <div className="lg:col-span-2"><Objective /></div>
                <div className="lg:col-span-2"><Experience /></div>
                <Education />
                <Skills />
                <Communication />
                <Leadership />
                <div className="lg:col-span-2"><References /></div>
                <div className="lg:col-span-2"><Reviews /></div>
            </main>
            <Footer />
            <ContactForm />
        </div>
        </div>
    );
}

export default App;
