
import { useEffect, useState } from 'react';
import QuoteCard from './QuoteCard.jsx';
import QuoteCategorySelect from './QuoteCategorySelect.jsx';

export default function Quotes() {
    const [quote, setQuote] = useState(null);
    const [category, setCategory] = useState('');
    const [status, setStatus] = useState('loading');
    const [requestId, setRequestId] = useState(0);

    useEffect(() => {
        const controller = new AbortController();

        async function fetchQuote() {
            setStatus('loading');
            setQuote(null);

            try {
                let url;

                if (requestId === 0 && category === '') {
                    url = '/api/quoteoftheday';
                } else {
                    url = '/api/randomquotes';

                    if (category) {
                        url += `?categories=${encodeURIComponent(category)}`;
                    }
                }

                const response = await fetch(url, {
                    signal: controller.signal
                });

                if (!response.ok) {
                    throw new Error(`Ошибка сервера: ${response.status}`);
                }

                const data = await response.json();

                if (!Array.isArray(data) || data.length === 0) {
                    throw new Error('Цитаты не найдены');
                }

                setQuote(data[0]);
                setStatus('ready');

            } catch (error) {
                if (error.name === 'AbortError') {
                    return;
                }

                console.error('Ошибка загрузки цитаты:', error);
                setStatus('error');
            }
        }

        fetchQuote();

        return () => {
            controller.abort();
        };
    }, [category, requestId]);

    function handleRandomQuote() {
        setCategory('');
        setRequestId((id) => id + 1);
    }

    function handleRetry() {
        setRequestId((id) => id + 1);
    }

    return (
        <section className="quotes-section">
            <div className="quotes-heading">
                <h2>Цитаты</h2>
                <p>Немного вдохновения на каждый день.</p>
            </div>

            <QuoteCategorySelect
                value={category}
                onChange={setCategory}
            />

            <button onClick={handleRandomQuote}>
                Получить случайную цитату
            </button>

            <div className="quote-result">
                {status === 'loading' && (
                    <p>Загрузка цитаты...</p>
                )}

                {status === 'error' && (
                    <div>
                        <p>Не удалось загрузить цитату.</p>

                        <button onClick={handleRetry}>
                            Повторить
                        </button>
                    </div>
                )}

                {status === 'ready' && (
                    <QuoteCard quote={quote} />
                )}
            </div>
        </section>
    );
}
