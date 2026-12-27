
export default function DeliveryOptions({
    delivery,
    setDelivery,
    address,
    setAddress,
    pickup,
    setPickup,
    giftWrap,
    setGiftWrap
}) {
    return (
        <div className="order-section">
            <h2>Способ получения</h2>

            <label>
                <input
                    type="radio"
                    name="delivery"
                    value="pickup"
                    checked={delivery === 'pickup'}
                    onChange={(e) => setDelivery(e.target.value)}
                />
                Самовывоз
            </label>

            <label>
                <input
                    type="radio"
                    name="delivery"
                    value="courier"
                    checked={delivery === 'courier'}
                    onChange={(e) => setDelivery(e.target.value)}
                />
                Курьерская доставка
            </label>

            {delivery === 'courier' && (
                <div>
                    <label>
                        Адрес доставки:

                        <input
                            type="text"
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            placeholder="Введите адрес"
                        />
                    </label>

                    <label>
                        <input
                            type="checkbox"
                            checked={giftWrap}
                            onChange={(e) => setGiftWrap(e.target.checked)}
                        />
                        Подарочная упаковка (+100 ₽)
                    </label>
                </div>
            )}

            {delivery === 'pickup' && (
                <div>
                    <label>
                        Пункт выдачи:

                        <select
                            value={pickup}
                            onChange={(e) => setPickup(e.target.value)}
                        >
                            <option value="">Выберите пункт</option>
                            <option value="Центральный пункт">
                                Центральный пункт
                            </option>
                            <option value="Северный пункт">
                                Северный пункт
                            </option>
                            <option value="Южный пункт">
                                Южный пункт
                            </option>
                        </select>
                    </label>
                </div>
            )}
        </div>
    );
}
