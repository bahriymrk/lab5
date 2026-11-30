function Leadership() {
   return (
       <section
           id="leadership"
           className="rounded-2xl border border-slate-200 bg-white p-6 shadow-md dark:border-slate-600 dark:bg-slate-800"
       >
           <h2 className="text-2xl font-semibold tracking-wide text-slate-900 dark:text-slate-100">Особисті якості</h2>

           <ul className="mt-4 grid gap-3 text-slate-700 sm:grid-cols-2 dark:text-slate-200">
               <li className="rounded-lg bg-amber-50 px-4 py-3 dark:bg-slate-700">Уважність до деталей</li>
               <li className="rounded-lg bg-amber-50 px-4 py-3 dark:bg-slate-700">Відповідальність</li>
               <li className="rounded-lg bg-amber-50 px-4 py-3 dark:bg-slate-700">Готовність навчатися</li>
               <li className="rounded-lg bg-amber-50 px-4 py-3 dark:bg-slate-700">Логічне мислення</li>
               <li className="rounded-lg bg-amber-50 px-4 py-3 sm:col-span-2 dark:bg-slate-700">Послідовність у виконанні завдань</li>
           </ul>
       </section>
   );
}

export default Leadership;
