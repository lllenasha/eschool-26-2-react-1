
import { useState, useEffect } from 'react';

import TimerDisplay from './TimerDisplay.jsx';
import TimerControls from './TimerControls.jsx';

export default function Timer() {
    const [seconds, setSeconds] = useState(0);
    const [isRunning, setIsRunning] = useState(false);

    useEffect(() => {
        if (!isRunning) {
            return;
        }

        const intervalId = setInterval(() => {
            setSeconds((s) => s + 1);
        }, 1000);

        return () => {
            clearInterval(intervalId);
        };
    }, [isRunning]);

    function handleToggle() {
        setIsRunning((current) => !current);
    }

    function handleBack() {
        setSeconds((s) => Math.max(0, s - 5));
    }

    function handleForward() {
        setSeconds((s) => s + 5);
    }

    function handleReset() {
        setSeconds(0);
        setIsRunning(false);
    }

    return (
        <section className="timer">
            <h2>Секундомер</h2>

            <TimerDisplay seconds={seconds} />

            <TimerControls
                isRunning={isRunning}
                onToggle={handleToggle}
                onBack={handleBack}
                onForward={handleForward}
                onReset={handleReset}
            />
        </section>
    );
}
