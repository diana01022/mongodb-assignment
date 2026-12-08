db.products.find()

db.products.find({ category: "laptop" })


db.products.find({ price: { $gt: 100 } })

db.products.find({
    price: { $gte: 50, $lte: 500 }
})

db.products.find({ available: true })

db.products.find().sort({ price: 1 })

db.products.find().sort({ price: -1 }).limit(5)

db.products.find({
    category: "laptop",
    "specifications.ram": { $gte: 16 }
})

db.products.find({}, { name: 1, price: 1, _id: 0 })

db.products.updateOne(
    { name: "Lenovo IdeaPad" },
    { $set: { price: 700 } }
)

db.products.updateMany(
    { category: "book" },
    { $set: { available: false } }
)

db.products.deleteOne({ name: "Lenovo IdeaPad" })
