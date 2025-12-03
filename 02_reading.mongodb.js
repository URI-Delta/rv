use ("ecommerce")


// db.products.find().pretty()
// db.products.find({"total":85999})
// db.products.find({"status":"Pending"})

// db.products.find({ "price": { $gt : 1000}})

// db.products.find({ "price": { $gte : 2499 , $lt:12000}})

// db.products.find({ $or: [{ category: "Electronics" }, { stock: { $lt: 50 } }] })

// db.products.find({},{name:1,price:1,_id:0,stock:1})


db.products.find().sort({ price: -1 }).skip(1).limit(2)