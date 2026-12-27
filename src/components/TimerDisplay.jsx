
export default function TimerDisplay({ seconds }) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    const formattedTime =
        String(minutes).padStart(2, '0') +
        ':' +
        String(remainingSeconds).padStart(2, '0');

    return (
        <div className="timer-display">
            {formattedTime}
        </div>
    );
}
