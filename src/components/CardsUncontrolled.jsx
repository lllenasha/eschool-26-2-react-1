
import { useRef, useState } from 'react';
import cardsData from '../data/cards.js';
import CardList from './CardList.jsx';
import CategorySelect from './CategorySelect.jsx';

export default function CardsUncontrolled() {
    const searchRef = useRef(null);

    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('all');

    const categories = [...new Set(
        cardsData.map((card) => card.category)
    )];

    const filteredCards = cardsData.filter((card) => {
        const query = search.toLowerCase();

        const matchesSearch =
            card.title.toLowerCase().includes(query) ||
            card.description.toLowerCase().includes(query);

        const matchesCategory =
            category === 'all' || card.category === category;

        return matchesSearch && matchesCategory;
    });

    function handleReset() {
        searchRef.current.value = '';
        setSearch('');
        setCategory('all');
        searchRef.current.focus();
    }

    return (
        <section>
            <h2>Неуправляемая фильтрация</h2>

            <input
                type="text"
                ref={searchRef}
                defaultValue=""
                placeholder="Поиск книги..."
                onChange={(e) => setSearch(e.target.value)}
            />

            <button onClick={handleReset}>
                Очистить
            </button>

            <CategorySelect
                category={category}
                onCategoryChange={setCategory}
                categories={categories}
            />

            <p>Найдено книг: {filteredCards.length}</p>

            <CardList cards={filteredCards} />
        </section>
    );
}
