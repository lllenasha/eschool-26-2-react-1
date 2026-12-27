export default function CategorySelect({
    category,
    onCategoryChange,
    categories
}) {
    return (
        <select
            value={category}
            onChange={(e) => onCategoryChange(e.target.value)}
        >
            <option value="all">
                Все категории
            </option>

            {categories.map((item) => (
                <option key={item} value={item}>
                    {item}
                </option>
            ))}
        </select>
    );
}
