const express = require('express');
const bodyParser = require('body-parser');

const mongoose = require("mongoose");

// 1. Connect to MongoDB
// This creates a database named 'birthdaysDB' automatically if it doesn't exist
mongoose.connect("mongodb+srv://birthdayApi:T17Dg7BoMvOjWvy7@cluster0.azeoeyt.mongodb.net/birthdaysDB?appName=Cluster0")
    .then(() => console.log("Connected to MongoDB!"))
    .catch(err => console.error("Connection error:", err));

// 2. Create the Schema (The Blueprint)
const birthdaySchema = new mongoose.Schema({
    name: String,
    day: Number,
    month: String
});

// 3. Create the Model (The Tool)
// We use this 'Birthday' variable to Find, Save, and Delete items.
const Birthday = mongoose.model("Birthday", birthdaySchema);

const app = express();

app.set('view engine', 'ejs');
app.use(bodyParser.urlencoded({ extended: true }));


app.get("/", async function(req, res) {
    
    // We use .find() to get everything in the database
    // "foundItems" will be the array containing all the birthdays
    try {
        const foundItems = await Birthday.find({});
        res.render("list", { birthdayList: foundItems });
    } catch (err) {
        console.log(err);
    }

});

app.post("/", async function(req, res) {
    
    const newName = req.body.personName;
    const newDay = req.body.birthDay;
    const newMonth = req.body.birthMonth;

    // Create a new Birthday document using our Model
    const person = new Birthday({
        name: newName,
        day: newDay,
        month: newMonth
    });

    // Save it to the DB
    await person.save();

    // Redirect to home to see the updated list
    res.redirect("/");
});


app.post("/delete", async function(req, res) {
    // 1. Catch the ID from the hidden input
    const checkedItemId = req.body.deleteId;

    // 2. Use Mongoose to find and delete it
    try {
        await Birthday.findByIdAndDelete(checkedItemId);
        console.log("Successfully deleted item with ID:", checkedItemId);
        
        // 3. Refresh the page
        res.redirect("/");
    } catch (err) {
        console.log(err);
    }
});


app.listen(3000, function() {
  console.log("Server started on port 3000");
});