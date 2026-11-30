function Header({ theme, onToggleTheme }) {
   return (
       <header className="mx-auto w-full max-w-5xl rounded-2xl border border-cyan-200 bg-white/90 p-6 shadow-lg backdrop-blur-sm md:p-8 dark:border-slate-600 dark:bg-slate-800">
           <h1 className="font-serif text-3xl font-bold tracking-wide text-slate-900 md:text-4xl dark:text-slate-100">
               Багрій Маркіян
           </h1>

           <address className="mt-5 not-italic">
               <ul className="grid gap-3 text-sm text-slate-700 md:grid-cols-2 md:text-base dark:text-slate-200">
                   <li className="rounded-lg bg-slate-100 px-3 py-2 dark:bg-slate-700">Львів, Україна</li>
                   <li>
                       <a
                           href="tel:+380939344739"
                           className="block rounded-lg bg-slate-100 px-3 py-2 transition hover:bg-cyan-100 hover:text-cyan-900 dark:bg-slate-700 dark:hover:bg-slate-600 dark:hover:text-cyan-100"
                       >
                           +38 093 934 47 39
                       </a>
                   </li>
                   <li>
                       <a
                           href="mailto:bahriy.mrk@gmail.com"
                           className="block rounded-lg bg-slate-100 px-3 py-2 transition hover:bg-cyan-100 hover:text-cyan-900 dark:bg-slate-700 dark:hover:bg-slate-600 dark:hover:text-cyan-100"
                       >
                           bahriy.mrk@gmail.com
                       </a>
                   </li>
                   <li>
                       <a
                           href="https://www.linkedin.com/"
                           target="_blank"
                           rel="noreferrer"
                           className="block rounded-lg bg-slate-100 px-3 py-2 transition hover:scale-[1.02] hover:bg-cyan-100 hover:text-cyan-900 dark:bg-slate-700 dark:hover:bg-slate-600 dark:hover:text-cyan-100"
                       >
                           LinkedIn
                       </a>
                   </li>
               </ul>
           </address>
           <button type="button" onClick={onToggleTheme}
            aria-pressed={theme === 'dark'}
            className="mt-4 rounded-lg bg-cyan-700 px-4 py-2 text-white hover:bg-cyan-800">
            {theme === 'dark' ? 'Денна тема' : 'Нічна тема'}
        </button>
    </header>
   );
}

export default Header;
