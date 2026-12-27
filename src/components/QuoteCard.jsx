export default function QuoteCard({ quote }) {
    if (!quote) {
        return null;
    }

    return (
        <article className="quote-card">
            <blockquote>
                «{quote.quote}»
            </blockquote>

            <p className="quote-author">
                — {quote.author}
            </p>
        </article>
    );
}
