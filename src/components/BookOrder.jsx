
import { useState } from 'react';

import booksData from '../data/books.js';
import BookCard from './BookCard.jsx';
import DeliveryOptions from './DeliveryOptions.jsx';
import GiftSection from './GiftSection.jsx';
import OrderSummary from './OrderSummary.jsx';

function createInitialBooks() {
    return booksData.map((book) => ({
        ...book,
        quantity: 0,
        format: 'paper',
        cover: 'soft'
    }));
}

export default function BookOrder() {
    const [books, setBooks] = useState(createInitialBooks);
    const [delivery, setDelivery] = useState('pickup');
    const [address, setAddress] = useState('');
    const [pickup, setPickup] = useState('');
    const [giftWrap, setGiftWrap] = useState(false);
    const [isGift, setIsGift] = useState(false);
    const [giftNote, setGiftNote] = useState('');
    const [sent, setSent] = useState(false);

    function handleUpdate(id, field, value) {
        setBooks((currentBooks) =>
            currentBooks.map((book) =>
                book.id === id
                    ? { ...book, [field]: value }
                    : book
            )
        );

        setSent(false);
    }

    function handleDeliveryChange(value) {
        setDelivery(value);

        if (value === 'pickup') {
            setGiftWrap(false);
        }

        setSent(false);
    }

    function handleAddressChange(value) {
        setAddress(value);
        setSent(false);
    }

    function handlePickupChange(value) {
        setPickup(value);
        setSent(false);
    }

    function handleGiftWrapChange(value) {
        setGiftWrap(value);
        setSent(false);
    }

    function handleGiftChange(value) {
        setIsGift(value);
        setSent(false);
    }

    function handleGiftNoteChange(value) {
        setGiftNote(value);
        setSent(false);
    }

    const booksCount = books.reduce(
        (sum, book) => sum + book.quantity,
        0
    );

    const booksTotal = books.reduce((sum, book) => {
        if (book.quantity === 0) {
            return sum;
        }

        const price = book.format === 'paper'
            ? book.paperPrice + (book.cover === 'hard' ? 200 : 0)
            : book.electronicPrice;

        return sum + price * book.quantity;
    }, 0);

    const total = booksTotal + (
        delivery === 'courier' && giftWrap ? 100 : 0
    );

    function handleReset() {
        setBooks(createInitialBooks());
        setDelivery('pickup');
        setAddress('');
        setPickup('');
        setGiftWrap(false);
        setIsGift(false);
        setGiftNote('');
        setSent(false);
    }

    function handleSubmit() {
        if (booksCount === 0) {
            return;
        }

        if (delivery === 'courier' && !address.trim()) {
            alert('Укажите адрес доставки.');
            return;
        }

        if (delivery === 'pickup' && !pickup) {
            alert('Выберите пункт выдачи.');
            return;
        }

        setSent(true);
    }

    const order = {
        books: books.filter((book) => book.quantity > 0),
        delivery,
        address: delivery === 'courier' ? address : null,
        pickup: delivery === 'pickup' ? pickup : null,
        giftWrap,
        isGift,
        giftNote: isGift ? giftNote : '',
        booksCount,
        total
    };

    return (
        <section className="book-order">
            <div className="order-heading">
                <h1>Заказ книг</h1>
                <p>Выберите книги и настройте свой заказ.</p>
            </div>

            <h2>Каталог книг</h2>

            <div className="order-books">
                {books.map((book) => (
                    <BookCard
                        key={book.id}
                        book={book}
                        onUpdate={handleUpdate}
                    />
                ))}
            </div>

            <DeliveryOptions
                delivery={delivery}
                setDelivery={handleDeliveryChange}
                address={address}
                setAddress={handleAddressChange}
                pickup={pickup}
                setPickup={handlePickupChange}
                giftWrap={giftWrap}
                setGiftWrap={handleGiftWrapChange}
            />

            <GiftSection
                isGift={isGift}
                setIsGift={handleGiftChange}
                giftNote={giftNote}
                setGiftNote={handleGiftNoteChange}
            />

            <OrderSummary
                booksCount={booksCount}
                total={total}
                onSubmit={handleSubmit}
                onReset={handleReset}
                sent={sent}
                order={order}
            />
        </section>
    );
}
