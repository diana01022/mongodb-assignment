
db.products.insertOne({
    name: "Lenovo IdeaPad",
    category: "laptop",
    price: 650,
    available: true,
    tags: ["student", "portable"],
    specifications: {
        ram: 16,
        storage: 512,
        processor: "Intel Core i5"
    },
    createdAt: new Date()
})

db.products.insertMany([
    {
        name: "MacBook Air",
        category: "laptop",
        price: 1200,
        available: true,
        tags: ["apple", "student"],
        specifications: {
            ram: 16,
            storage: 512,
            processor: "M3"
        },
        createdAt: new Date()
    },
    {
        name: "HP Pavilion",
        category: "laptop",
        price: 850,
        available: true,
        tags: ["work", "student"],
        specifications: {
            ram: 16,
            storage: 512,
            processor: "Intel Core i5"
        },
        createdAt: new Date()
    },
    {
        name: "ASUS VivoBook",
        category: "laptop",
        price: 750,
        available: true,
        tags: ["budget", "student"],
        specifications: {
            ram: 8,
            storage: 512,
            processor: "AMD Ryzen 5"
        },
        createdAt: new Date()
    },
    {
        name: "Acer Aspire",
        category: "laptop",
        price: 550,
        available: true,
        tags: ["budget", "work"],
        specifications: {
            ram: 8,
            storage: 256,
            processor: "Intel Core i3"
        },
        createdAt: new Date()
    },
    {
        name: "iPhone 16",
        category: "phone",
        price: 950,
        available: true,
        tags: ["apple", "smartphone"],
        specifications: {
            storage: 128,
            camera: "48 MP",
            screen: "6.1 inches"
        },
        createdAt: new Date()
    },
    {
        name: "Samsung Galaxy S25",
        category: "phone",
        price: 900,
        available: true,
        tags: ["samsung", "android"],
        specifications: {
            storage: 256,
            camera: "50 MP",
            screen: "6.2 inches"
        },
        createdAt: new Date()
    },
    {
        name: "Google Pixel 9",
        category: "phone",
        price: 800,
        available: true,
        tags: ["google", "android"],
        specifications: {
            storage: 128,
            camera: "50 MP",
            screen: "6.3 inches"
        },
        createdAt: new Date()
    },
    {
        name: "Xiaomi 14",
        category: "phone",
        price: 700,
        available: true,
        tags: ["xiaomi", "android"],
        specifications: {
            storage: 256,
            camera: "50 MP",
            screen: "6.36 inches"
        },
        createdAt: new Date()
    },
    {
        name: "OnePlus 13",
        category: "phone",
        price: 850,
        available: true,
        tags: ["oneplus", "android"],
        specifications: {
            storage: 256,
            camera: "50 MP",
            screen: "6.82 inches"
        },
        createdAt: new Date()
    },
    {
        name: "Basic T-shirt",
        category: "clothing",
        price: 15,
        available: true,
        tags: ["casual", "cotton"],
        specifications: {
            size: "M",
            color: "black",
            material: "cotton"
        },
        createdAt: new Date()
    },
    {
        name: "Winter Jacket",
        category: "clothing",
        price: 120,
        available: true,
        tags: ["winter", "warm"],
        specifications: {
            size: "L",
            color: "blue",
            material: "polyester"
        },
        createdAt: new Date()
    },
    {
        name: "Blue Jeans",
        category: "clothing",
        price: 50,
        available: true,
        tags: ["casual", "denim"],
        specifications: {
            size: "M",
            color: "blue",
            material: "denim"
        },
        createdAt: new Date()
    },
    {
        name: "Hoodie",
        category: "clothing",
        price: 45,
        available: true,
        tags: ["casual", "comfortable"],
        specifications: {
            size: "L",
            color: "grey",
            material: "cotton"
        },
        createdAt: new Date()
    },
    {
        name: "Running Shoes",
        category: "clothing",
        price: 90,
        available: true,
        tags: ["sport", "running"],
        specifications: {
            size: 42,
            color: "white",
            material: "mesh"
        },
        createdAt: new Date()
    },
    {
        name: "Harry Potter",
        category: "book",
        price: 20,
        available: true,
        tags: ["fantasy", "fiction"],
        specifications: {
            author: "J.K. Rowling",
            pages: 320,
            language: "English"
        },
        createdAt: new Date()
    },
    {
        name: "The Hobbit",
        category: "book",
        price: 18,
        available: true,
        tags: ["fantasy", "adventure"],
        specifications: {
            author: "J.R.R. Tolkien",
            pages: 310,
            language: "English"
        },
        createdAt: new Date()
    },
    {
        name: "1984",
        category: "book",
        price: 15,
        available: true,
        tags: ["classic", "fiction"],
        specifications: {
            author: "George Orwell",
            pages: 328,
            language: "English"
        },
        createdAt: new Date()
    },
    {
        name: "The Great Gatsby",
        category: "book",
        price: 14,
        available: true,
        tags: ["classic", "literature"],
        specifications: {
            author: "F. Scott Fitzgerald",
            pages: 180,
            language: "English"
        },
        createdAt: new Date()
    },
    {
        name: "Dune",
        category: "book",
        price: 22,
        available: true,
        tags: ["science fiction", "adventure"],
        specifications: {
            author: "Frank Herbert",
            pages: 500,
            language: "English"
        },
        createdAt: new Date()
    }
])
