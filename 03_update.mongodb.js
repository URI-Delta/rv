use ("ecommerce")

// db.products.updateOne(
// { name: "Wireless Mouse" },
// { $set: { price: 899 } }
// )

// db.products.find({name:"Wireless Mouse"})


// db.products.updateMany(
//     {category:"Electronics" },
//     {$inc: {stock :11}}
// )

// db.products.find()

// db.products.updateMany(
// { name: "Wireless Mouse" },
// // { $push: { tags: "new" ,"mouse" }  }
// {$push: {tags : {$each:["new","mouse"]}}}
// )


// db.products.updateMany(
//     {stock : 30},
//     {$push: {tags:"new"}}
// )

// db.products.updateOne(
//     {stock :30},
//     {$pull: {tags: "new"}}
// )