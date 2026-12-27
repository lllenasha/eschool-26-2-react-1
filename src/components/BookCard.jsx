
export default function BookCard({ book, onUpdate }) {
    const price = book.format === 'paper'
        ? book.paperPrice + (book.cover === 'hard' ? 200 : 0)
        : book.electronicPrice;

    return (
        <div className="order-book-card">
            <img src={book.image} alt={book.title} />

            <div className="order-book-info">
                <h3>{book.title}</h3>
                <p>{book.author}</p>

                <label>
                    Формат книги:

                    <select
                        value={book.format}
                        onChange={(e) =>
                            onUpdate(book.id, 'format', e.target.value)
                        }
                    >
                        <option value="paper">Бумажная</option>
                        <option value="electronic">Электронная</option>
                    </select>
                </label>

                {book.format === 'paper' && (
                    <label>
                        Обложка:

                        <select
                            value={book.cover}
                            onChange={(e) =>
                                onUpdate(book.id, 'cover', e.target.value)
                            }
                        >
                            <option value="soft">Мягкая</option>
                            <option value="hard">Твёрдая (+200 ₽)</option>
                        </select>
                    </label>
                )}

                <p className="book-price">
                    Цена: {price} ₽
                </p>

                <div className="quantity-controls">
                    <button
                        disabled={book.quantity === 0}
                        onClick={() =>
                            onUpdate(
                                book.id,
                                'quantity',
                                Math.max(0, book.quantity - 1)
                            )
                        }
                    >
                        −
                    </button>

                    <span>{book.quantity}</span>

                    <button
                        onClick={() =>
                            onUpdate(
                                book.id,
                                'quantity',
                                book.quantity + 1
                            )
                        }
                    >
                        +
                    </button>
                </div>
            </div>
        </div>
    );
}
