
import Header from './components/Header.jsx';
import Container from './components/Container.jsx';
import BookOrder from './components/BookOrder.jsx';
import CardsControlled from './components/CardsControlled.jsx';
import CardsUncontrolled from './components/CardsUncontrolled.jsx';
import Timer from './components/Timer.jsx';
import Quotes from './components/Quotes.jsx';

import './styles.css';

export default function App() {
    return (
        <main className="app">
            <Header />

            <Container />

            <hr />

            <BookOrder />

            <hr />

            <CardsControlled />

            <hr />

            <CardsUncontrolled />

            <hr />

            <Timer />

            <hr />

            <Quotes />
        </main>
    );
}
