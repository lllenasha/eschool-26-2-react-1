
import Card from './Card.jsx';

export default function CardList({ cards }) {
    if (cards.length === 0) {
        return <p>Ничего не найдено.</p>;
    }

    return (
        <div className="cards">
            {cards.map((card) => (
                <Card
                    key={card.id}
                    title={card.title}
                    author={card.author}
                    description={card.description}
                    image={card.image}
                >
                    {card.category}
                </Card>
            ))}
        </div>
    );
}
