
export default function Greeting({ name, changed }) {
    return (
        <div className="greeting-box">
            {changed
                ? `Привет, у тебя поменялось имя, теперь ты ${name}!`
                : `Привет, ${name}!`}
        </div>
    );
}
