export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    imageUrl: string;
    category: string;
}

// Моковые данные для товаров столярной мастерской
// Эти данные используются для прототипирования каталога товаров
export const products: Product[] = [
    {
        id: "1",
        name: "Стол-река из карагача",
        description: "Уникальный стол из цельного слэба карагача с заливкой эпоксидной смолой. Ручная работа.",
        price: 350000,
        imageUrl: "/images/table-river.jpg",
        category: "Столы-реки",
    },
    {
        id: "2",
        name: "Дизайнерский стеллаж в стиле лофт",
        description: "Надежный стеллаж из массива сосны и металлического профиля. Идеально для современных интерьеров.",
        price: 120000,
        imageUrl: "/images/shelf-loft.jpg",
        category: "Лофт",
    },
    {
        id: "3",
        name: "Слэб для барной стойки",
        description: "Широкий слэб твердой породы дерева, подготовленный для создания барной стойки или кухонного острова.",
        price: 85000,
        imageUrl: "/images/slab-bar.jpg",
        category: "Слэбы",
    },
    {
        id: "4",
        name: "Тумба под ТВ из ясеня",
        description: "Минималистичная тумба под телевизор из натурального ясеня с выдвижными ящиками.",
        price: 180000,
        imageUrl: "/images/tv-stand.jpg",
        category: "Лофт",
    }
];
