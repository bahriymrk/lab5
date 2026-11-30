import { useEffect, useState } from 'react';

function Reviews() {
    const [comments, setComments] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const controller = new AbortController();
        fetch('https://jsonplaceholder.typicode.com/posts/2/comments', {
            signal: controller.signal
        })
            .then(response => {
                if (!response.ok) throw new Error('Помилка завантаження');
                return response.json();
            })
            .then(data => {
                setComments(data);
                setIsLoading(false);
            })
            .catch(error => {
                if (error.name === 'AbortError') return;
                setError(error.message);
                setIsLoading(false);
            });
        return () => controller.abort();
    }, []);

    return (
        <section id="reviews" className="rounded-2xl border border-slate-200
            bg-white p-6 shadow-md dark:border-slate-600 dark:bg-slate-800">
            <h2 className="text-2xl font-semibold">Відгуки</h2>
            <p className="mt-2">Навчальні коментарі з JSONPlaceholder (варіант 2).</p>
            {isLoading && <p role="status">Завантаження...</p>}
            {error && <p role="alert">{error}</p>}
            <div className="mt-4 space-y-3">
                {comments.map(comment => (
                    <article key={comment.id} className="break-words rounded-xl border
                        border-slate-200 bg-slate-50 p-4 dark:border-slate-600 dark:bg-slate-700">
                        <h3 className="font-bold">{comment.name}</h3>
                        <p className="mt-1 text-sm text-cyan-700 dark:text-cyan-200">{comment.email}</p>
                        <p className="mt-2">{comment.body}</p>
                    </article>
                ))}
            </div>
        </section>
    );
}
export default Reviews;
