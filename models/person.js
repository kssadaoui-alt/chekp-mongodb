const mongoose = require("mongoose");

// إنشاء Schema لشخص
const personSchema = new mongoose.Schema({
    name: { type: String, required: true }, // الاسم مطلوب
    age: Number,                             // العمر اختياري
    favoriteFoods: { type: [String], default: [] } // قائمة المأكولات المفضلة
});

// إنشاء نموذج Mongoose
const Person = mongoose.model("Person", personSchema);

module.exports = Person;