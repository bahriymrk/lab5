import { useEffect, useState } from 'react';

const endpoint = 'https://formspree.io/f/mdegroge';
const fieldClass = 'w-full rounded-lg border border-slate-300 bg-white p-2 '
    + 'text-slate-800 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100';

function ContactForm() {
    const [isOpen, setIsOpen] = useState(false);
    const [status, setStatus] = useState('');

    useEffect(() => {
        const timer = setTimeout(() => setIsOpen(true), 60000);
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        if (!isOpen) return;
        function closeOnEscape(event) {
            if (event.key === 'Escape') setIsOpen(false);
        }
        document.addEventListener('keydown', closeOnEscape);
        const previous = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', closeOnEscape);
            document.body.style.overflow = previous;
        };
    }, [isOpen]);

    function handleSubmit(event) {
        if (endpoint.includes('YOUR_FORM_ID')) {
            event.preventDefault();
            setStatus('Спочатку додайте власний endpoint Formspree.');
        }
    }

    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4"
            role="dialog" aria-modal="true" aria-labelledby="contactTitle">
            <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl
                bg-white p-6 text-slate-800 shadow-xl dark:bg-slate-800 dark:text-slate-100">
                <h2 id="contactTitle" className="mb-4 text-xl font-bold">
                    Форма зворотного зв'язку
                </h2>
                <form action={endpoint} method="POST" onSubmit={handleSubmit} className="grid gap-3">
                    <label>Ім'я<input autoFocus name="name" type="text" required className={fieldClass} /></label>
                    <label>Email<input name="email" type="email" required className={fieldClass} /></label>
                    <label>Телефон<input name="phone" type="tel" required className={fieldClass} /></label>
                    <label>Повідомлення<textarea name="message" rows="4" required className={fieldClass} /></label>
                    {status && <p role="status" className="text-red-700 dark:text-red-300">{status}</p>}
                    <button type="submit" className="rounded-lg bg-cyan-700 p-2 text-white hover:bg-cyan-800">
                        Надіслати
                    </button>
                    <button type="button" onClick={() => setIsOpen(false)}
                        className="rounded-lg border border-slate-300 p-2 dark:border-slate-600">
                        Закрити
                    </button>
                </form>
            </div>
        </div>
    );
}
export default ContactForm;
