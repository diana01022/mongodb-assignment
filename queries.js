
 // 1. Kuva kõik tooted
db.products.find()

// 2. Leia kõik sülearvutid
db.products.find({ category: "laptop" })

// 3. Leia tooted, mille hind on üle 100 euro
db.products.find({ price: { $gt: 100 } })

// 4. Leia tooted hinnavahemikus 50–500 eurot (piirid kaasa arvatud)
db.products.find({
    price: { $gte: 50, $lte: 500 }
})

// 5. Leia laos saadaval olevad tooted
db.products.find({ available: true })

// 6. Sorteeri tooted hinna järgi kasvavalt
db.products.find().sort({ price: 1 })

// 7. Kuva viis kõige kallimat toodet
db.products.find().sort({ price: -1 }).limit(5)

// 8. Leia sülearvutid, millel on vähemalt 16 GB muutmälu
db.products.find({
    category: "laptop",
    "specifications.ram": { $gte: 16 }
})

// 9. Kuva ainult toodete nimed ja hinnad
db.products.find({}, { name: 1, price: 1, _id: 0 })

// 10. Muuda ühe toote hinda
db.products.updateOne(
    { name: "Lenovo IdeaPad" },
    { $set: { price: 700 } }
)

// 11. Muuda ühe kategooria kõik tooted mittesaadavaks
db.products.updateMany(
    { category: "book" },
    { $set: { available: false } }
)

// 12. Kustuta üks toode
db.products.deleteOne({ name: "Lenovo IdeaPad" })
