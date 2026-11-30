function Skills() {
   return (
       <section
           id="skills"
           className="rounded-2xl border border-slate-200 bg-white p-6 shadow-md dark:border-slate-600 dark:bg-slate-800"
       >
           <h2 className="text-2xl font-semibold tracking-wide text-slate-900 dark:text-slate-100">Навички</h2>

           <ul className="mt-4 grid gap-3 text-slate-700 sm:grid-cols-2 dark:text-slate-200">
               <li className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 transition hover:scale-[1.02] hover:bg-cyan-50 dark:border-slate-600 dark:bg-slate-700 dark:hover:bg-slate-600">HTML5 та семантична розмітка</li>
               <li className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 transition hover:scale-[1.02] hover:bg-cyan-50 dark:border-slate-600 dark:bg-slate-700 dark:hover:bg-slate-600">Базовий CSS та адаптивні макети</li>
               <li className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 transition hover:scale-[1.02] hover:bg-cyan-50 dark:border-slate-600 dark:bg-slate-700 dark:hover:bg-slate-600">JavaScript (базовий рівень)</li>
               <li className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 transition hover:scale-[1.02] hover:bg-cyan-50 dark:border-slate-600 dark:bg-slate-700 dark:hover:bg-slate-600">React: компоненти та props</li>
               <li className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 transition hover:scale-[1.02] hover:bg-cyan-50 dark:border-slate-600 dark:bg-slate-700 dark:hover:bg-slate-600">Git та організація коду</li>
               <li className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 transition hover:scale-[1.02] hover:bg-cyan-50 dark:border-slate-600 dark:bg-slate-700 dark:hover:bg-slate-600">Акуратна структура проєкту</li>
           </ul>
       </section>
   );
}

export default Skills;
