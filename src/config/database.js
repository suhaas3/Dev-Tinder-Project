const mongoose = require("mongoose");

const connectDb = async () => {
    await mongoose.connect(process.env.MONGO_URI);
};

module.exports = connectDb;





// const mongoose = require('mongoose');

// const connectDb = async () => {
//   await mongoose.connect(
//     "mongodb+srv://DevTinderProject:UM1p5bUmJ06PUuDt@cluster0.eqbstqy.mongodb.net/devTinder"
//   )
// }

// // module.exports = {
// //   connectDb
// // }

// module.exports = connectDb;




// const mongoose = require("mongoose");

// const connectDb = async () => {
//   try {
//     await mongoose.connect(process.env.MONGO_URI);
//     console.log("✅ MongoDB Connected");
//   } catch (error) {
//     console.error("❌ MongoDB Connection Error:", error.message);
//     process.exit(1);
//   }
// };

// module.exports = connectDb;
