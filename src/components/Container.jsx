
import { useState } from 'react';
import Greeting from './Greeting.jsx';
import NameChangeButton from './NameChangeButton.jsx';
import Card from './Card.jsx';

import book_1 from '../images/book-1.jpg';
import book_2 from '../images/book-2.jpg';
import book_3 from '../images/book-3.jpg';
import book_4 from '../images/book-4.jpg';
import book_5 from '../images/book-5.jpg';
import book_6 from '../images/book-6.jpg';

const names = [
    'Елена',
    'Лена',
    'Леночка',
    'НеЛена',
    'Мария',
    'Дарья'
];

function getRandomName(previousName) {
    const availableNames = names.filter(
        (name) => name !== previousName
    );

    const randomIndex = Math.floor(
        Math.random() * availableNames.length
    );

    return availableNames[randomIndex];
}

const cards = [
    {
        id: 1,
        title: '1984',
        author: 'Джордж Оруэлл',
        description: 'Гражданин бунтует против тоталитарной системы и тотальной слежки.',
        image: book_1,
        genre: 'Антиутопия',
        color: '#ffffff'
    },
    {
        id: 2,
        title: 'Убить пересмешника',
        author: 'Харпер Ли',
        description: 'История о справедливости и человеческих предрассудках.',
        image: book_2,
        color: '#f5f7fa'
    },
    {
        id: 3,
        title: 'Три товарища',
        author: 'Эрих Мария Ремарк',
        description: 'Трое друзей проходят через испытания, сохраняя дружбу и любовь.',
        image: book_3,
        genre: 'Роман',
        color: '#ffffff'
    },
    {
        id: 4,
        title: 'Гордость и предубеждение',
        author: 'Джейн Остин',
        description: 'История любви и общественных предрассудков.',
        image: book_4,
        color: '#f5f7fa'
    },
    {
        id: 5,
        title: 'Алхимик',
        author: 'Пауло Коэльо',
        description: 'Философская история о поиске своего предназначения.',
        image: book_5,
        genre: 'Философская проза',
        color: '#ffffff'
    },
    {
        id: 6,
        title: 'Зулейха открывает глаза',
        author: 'Гузель Яхина',
        description: 'История женщины, которая учится выживать в непростых обстоятельствах.',
        image: book_6,
        color: '#f5f7fa'
    }
];

export default function Container() {
    const [name, setName] = useState(
        () => names[Math.floor(Math.random() * names.length)]
    );

    const [changed, setChanged] = useState(false);

    function handleNameChange() {
        setName((currentName) => getRandomName(currentName));
        setChanged(true);
    }

    return (
        <section>
            <Greeting name={name} changed={changed} />

            <NameChangeButton
                onNameChange={handleNameChange}
            />

            <div className="cards">
                {cards.map((card) => (
                    <Card
                        key={card.id}
                        title={card.title}
                        author={card.author}
                        description={card.description}
                        image={card.image}
                        color={card.color}
                    >
                        {card.genre}
                    </Card>
                ))}
            </div>
        </section>
    );
}
