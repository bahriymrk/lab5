function References() {
   return (
       <section
           id="references"
           className="rounded-2xl border border-slate-200 bg-white p-6 shadow-md dark:border-slate-600 dark:bg-slate-800"
       >
           <h2 className="text-2xl font-semibold tracking-wide text-slate-900 dark:text-slate-100">Посилання</h2>

           <ul className="mt-4 grid gap-3 text-slate-700 sm:grid-cols-3 dark:text-slate-200">
               <li>
                   <a
                       href="https://github.com/"
                       target="_blank"
                       rel="noreferrer"
                       className="block rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-center transition hover:bg-slate-900 hover:text-white dark:border-slate-600 dark:bg-slate-700 dark:hover:bg-slate-600"
                   >
                       GitHub
                   </a>
               </li>
               <li>
                   <a
                       href="https://www.linkedin.com/"
                       target="_blank"
                       rel="noreferrer"
                       className="block rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-center transition hover:bg-cyan-700 hover:text-white dark:border-slate-600 dark:bg-slate-700"
                   >
                       LinkedIn
                   </a>
               </li>
               <li>
                   <a
                       href="mailto:bahriy.mrk@gmail.com"
                       className="block rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-center transition hover:bg-emerald-700 hover:text-white dark:border-slate-600 dark:bg-slate-700"
                   >
                       Написати на email
                   </a>
               </li>
           </ul>
       </section>
   );
}

export default References;
