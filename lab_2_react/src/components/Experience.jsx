function Experience() {
   return (
       <section
           id="experience"
           className="rounded-2xl border border-slate-200 bg-white p-6 shadow-md dark:border-slate-600 dark:bg-slate-800"
       >
           <h2 className="text-2xl font-semibold tracking-wide text-slate-900 dark:text-slate-100">Досвід</h2>

           <article className="mt-5 rounded-xl border border-cyan-200 bg-cyan-50/60 p-5 shadow-sm dark:border-slate-600 dark:bg-slate-700">
               <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">Початковий frontend-розробник</h3>

               <p className="mt-2 font-medium text-cyan-900 dark:text-cyan-200">Навчальні та власні проєкти | Львів, Україна</p>

               <p className="mt-1 text-sm tracking-wide text-slate-600 dark:text-slate-300">Вересень 2025 — Травень 2026</p>

               <p className="mt-3 leading-relaxed text-slate-700 dark:text-slate-200">
                   Працював над створенням базових HTML-сторінок,
                   структуруванням контенту та підготовкою сторінок
                   до подальшої стилізації.
               </p>

               <ul className="mt-4 space-y-2 text-slate-700 dark:text-slate-200">
                   <li className="rounded-md bg-white px-3 py-2 dark:bg-slate-800">Створював семантичну структуру сторінок за допомогою HTML.</li>
                   <li className="rounded-md bg-white px-3 py-2 dark:bg-slate-800">Використовував заголовки, параграфи, списки та посилання.</li>
                   <li className="rounded-md bg-white px-3 py-2 dark:bg-slate-800">Підготовлював HTML-розмітку для подальшої роботи з CSS.</li>
                   <li className="rounded-md bg-white px-3 py-2 dark:bg-slate-800">Працював над логічним поділом сторінки на окремі блоки.</li>
               </ul>
           </article>

           <article className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-5 shadow-sm dark:border-slate-600 dark:bg-slate-700">
               <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">Робота з навчальними вебпроєктами</h3>

               <p className="mt-2 font-medium text-slate-700 dark:text-slate-200">Самостійна практика | Онлайн</p>

               <p className="mt-1 text-sm tracking-wide text-slate-600 dark:text-slate-300">Січень 2025 — Серпень 2025</p>

               <p className="mt-3 leading-relaxed text-slate-700 dark:text-slate-200">
                   Виконував практичні завдання з верстки та вивчав основи
                   побудови сторінок для майбутнього використання у React-компонентах.
               </p>

               <ul className="mt-4 space-y-2 text-slate-700 dark:text-slate-200">
                   <li className="rounded-md bg-white px-3 py-2 transition hover:translate-x-1 dark:bg-slate-800">Створював сторінки “Про мене”, портфоліо та резюме.</li>
                   <li className="rounded-md bg-white px-3 py-2 transition hover:translate-x-1 dark:bg-slate-800">Вчився правильно будувати ієрархію заголовків.</li>
                   <li className="rounded-md bg-white px-3 py-2 transition hover:translate-x-1 dark:bg-slate-800">Працював із внутрішніми та зовнішніми посиланнями.</li>
               </ul>
           </article>
       </section>
   );
}

export default Experience;
