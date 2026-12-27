
export default function OrderSummary({
    booksCount,
    total,
    onSubmit,
    onReset,
    sent,
    order
}) {
    return (
        <div className="order-summary">
            <h2>Ваш заказ</h2>

            <p>Количество книг: {booksCount}</p>

            <p>
                Общая стоимость:
                <strong> {total} ₽</strong>
            </p>

            <button
                onClick={onSubmit}
                disabled={booksCount === 0 || sent}
            >
                Оформить заказ
            </button>

            <button onClick={onReset}>
                Сбросить
            </button>

            {sent && (
                <div>
                    <p className="success-message">
                        Заказ успешно оформлен!
                    </p>

                    <h3>Содержимое заказа:</h3>

                    <pre className="order-json">
                        {JSON.stringify(order, null, 2)}
                    </pre>
                </div>
            )}
        </div>
    );
}
