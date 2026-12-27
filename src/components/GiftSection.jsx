
export default function GiftSection({
    isGift,
    setIsGift,
    giftNote,
    setGiftNote
}) {
    return (
        <div className="order-section">
            <h2>Подарок</h2>

            <label>
                <input
                    type="checkbox"
                    checked={isGift}
                    onChange={(e) => setIsGift(e.target.checked)}
                />
                Это подарок
            </label>

            {isGift && (
                <label>
                    Текст открытки:

                    <textarea
                        value={giftNote}
                        onChange={(e) => setGiftNote(e.target.value)}
                        placeholder="Напишите поздравление"
                    />
                </label>
            )}
        </div>
    );
}
