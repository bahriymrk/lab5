function Education() {
   return (
       <section
           id="education"
           className="rounded-2xl border border-slate-200 bg-white p-6 shadow-md transition hover:shadow-lg dark:border-slate-600 dark:bg-slate-800"
       >
           <h2 className="text-2xl font-semibold tracking-wide text-slate-900 dark:text-slate-100">Освіта</h2>

           <article className="mt-5 rounded-xl border-2 border-emerald-200 bg-emerald-50/60 p-5 dark:border-slate-600 dark:bg-slate-700">
               <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">Кібербезпека</h3>

               <p className="mt-2 font-medium text-emerald-900 dark:text-emerald-200">Національний університет «Львівська політехніка»</p>

               <p className="mt-1 text-sm tracking-wide text-slate-600 dark:text-slate-300">2023 — дотепер</p>

               <p className="mt-3 leading-relaxed text-slate-700 dark:text-slate-200">
                   Навчання за спеціальністю «Кібербезпека».
               </p>
           </article>
       </section>
   );
}

export default Education;
