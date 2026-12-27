
export default function Card({
    title,
    author,
    description,
    image,
    color,
    children
}) {
    return (
        <div
            className="book-card"
            style={color ? { backgroundColor: color } : {}}
        >
            <img src={image} alt={title} />

            <h3>{title}</h3>
            <h4>{author}</h4>
            <p>{description}</p>

            {children && (
                <div className="book-genre">
                    {children}
                </div>
            )}
        </div>
    );
}
