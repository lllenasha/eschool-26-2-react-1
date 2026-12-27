const categories = [
    { value: '', label: 'Любая категория' },
    { value: 'wisdom', label: 'Мудрость' },
    { value: 'life', label: 'Жизнь' },
    { value: 'love', label: 'Любовь' },
    { value: 'humor', label: 'Юмор' },
    { value: 'success', label: 'Успех' },
    { value: 'courage', label: 'Смелость' },
    { value: 'happiness', label: 'Счастье' }
];

export default function QuoteCategorySelect({ value, onChange }) {
    return (
        <select
            value={value}
            onChange={(e) => onChange(e.target.value)}
        >
            {categories.map((category) => (
                <option
                    key={category.value || 'all'}
                    value={category.value}
                >
                    {category.label}
                </option>
            ))}
        </select>
    );
}
