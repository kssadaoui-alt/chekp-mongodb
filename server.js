require("dotenv").config();
const mongoose = require("mongoose");

// ------------------------------
// تعريف Schema والموديل
// ------------------------------
const personSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  favoriteFoods: { type: [String], default: [] }
});

const Person = mongoose.model("Person", personSchema);

// ------------------------------
// الاتصال بقاعدة البيانات
// ------------------------------
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connecté avec succès"))
  .catch(err => console.error("Erreur de connexion :", err));

// ------------------------------
// CRUD باستخدام async/await
// ------------------------------

// 1️⃣ إنشاء شخص وحفظه
const createAndSavePerson = async () => {
  const person = new Person({
    name: "Karima",
    age: 25,
    favoriteFoods: ["Pizza", "Pasta"]
  });
  const savedPerson = await person.save();
  console.log("Created Person:", savedPerson);
  return savedPerson;
};

// 2️⃣ إنشاء عدة سجلات
const createManyPeople = async () => {
  const arrayOfPeople = [
    { name: "Alice", age: 30, favoriteFoods: ["Salad", "Sandwich"] },
    { name: "Bob", age: 22, favoriteFoods: ["Burger"] },
    { name: "Mary", age: 28, favoriteFoods: ["Burrito"] }
  ];
  const people = await Person.create(arrayOfPeople);
  console.log("Many People Created:", people);
  return people;
};

// 3️⃣ البحث عن الأشخاص بالاسم
const findPeopleByName = async (personName) => {
  const people = await Person.find({ name: personName });
  console.log(`People with name "${personName}":`, people);
  return people;
};

// 4️⃣ البحث عن شخص بمأكولات مفضلة
const findOneByFood = async (food) => {
  const person = await Person.findOne({ favoriteFoods: food });
  console.log(`Person who likes ${food}:`, person);
  return person;
};

// 5️⃣ البحث عن شخص بالـ ID
const findPersonById = async (personId) => {
  const person = await Person.findById(personId);
  console.log("Person Found by ID:", person);
  return person;
};

// 6️⃣ تحديث وإضافة "hamburger" إلى favoriteFoods
const findEditThenSave = async (personId) => {
  const person = await Person.findById(personId);
  if (!person) return;
  person.favoriteFoods.push("hamburger");
  const updatedPerson = await person.save();
  console.log("Updated Person:", updatedPerson);
  return updatedPerson;
};

// 7️⃣ تحديث العمر باستخدام findOneAndUpdate
const findAndUpdate = async (personName) => {
  const updatedPerson = await Person.findOneAndUpdate(
    { name: personName },
    { age: 20 },
    { returnDocument: "after" } // بديل new: true
  );
  console.log("Updated Age:", updatedPerson);
  return updatedPerson;
};

// 8️⃣ حذف شخص بالـ ID
const removeById = async (personId) => {
  const removedPerson = await Person.findByIdAndDelete(personId); // بديل findByIdAndRemove
  console.log("Removed Person:", removedPerson);
  return removedPerson;
};

// 9️⃣ حذف عدة أشخاص بالاسم "Mary"
const removeManyPeople = async () => {
  const result = await Person.deleteMany({ name: "Mary" }); // بديل remove()
  console.log("Removed Many People:", result);
  return result;
};

// 🔟 البحث باستخدام Chain
const queryChain = async () => {
  const data = await Person.find({ favoriteFoods: "Burrito" })
    .sort({ name: 1 })
    .limit(2)
    .select("-age")
    .exec();
  console.log("Query Chain Result:", data);
  return data;
};

// ------------------------------
// تنفيذ جميع الدوال
// ------------------------------
const run = async () => {
  const person = await createAndSavePerson();
  await createManyPeople();
  await findPeopleByName("Alice");
  await findOneByFood("Burger");
  await findPersonById(person._id);
  await findEditThenSave(person._id);
  await findAndUpdate("Alice");
  await removeById(person._id);
  await removeManyPeople();
  await queryChain();
};

run();