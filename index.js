const express = require('express');
const app = express();
const ejs = require('ejs');
app.set('view engine', 'ejs');
const port = 5100;
app.use(express.urlencoded({ extended: true }));
const mongoose = require("mongoose");
// const express = require('express');
const userRoute = require('./routes/user.route');
app.use('/user', userRoute)



let URI = "mongodb+srv://Marvel:Marvelou9.@cluster0.vrv5sf2.mongodb.net/Marvel_db?retryWrites=true&w=majority&appName=Cluster0";

mongoose.connect(URI)
    .then(() => {
        console.log("Connected to MongoDB");
    })
    .catch((err) => {
        console.error("MongoDB connection error:", err);
    })


app.get('/students', (req, res) => {
    res.send(allStudents);
});
app.get('/songs', (req, res) => {
    res.send(allSongs);
});

// let allSongs = [
//     { id: 1, title: 'Song One', artist: 'Wizkid', musicurl: 'https://open.spotify.com/artist/3tVQdUvClmAT7URs9V3rsp?si=-BUWHS-fQcGORHV-BS5TSw' },
//     { id: 2, title: 'Song Two', artist: 'Seyi Vibez', musicurl: 'https://open.spotify.com/artist/4zmZ8lVLzGc84S4v2B1rLx?si=VcLIYX8HSMKQhIW4FxTfAw' },
//     { id: 3, title: 'Song Three', artist: 'Rema', musicurl: 'https://open.spotify.com/artist/46pWGuE3dSwY3bMMXGBvVS?si=r_u8FGDITqK3UsqUuUU3Bw' },
// ]
// let allStudents = [
//     { id: 1, name: 'Student One', age: 20 },
//     { id: 2, name: 'Student Two', age: 22 },
//     { id: 3, name: 'Student Three', age: 21 },
// ]

// app.post('/signin',);

// app.post('/signup',);

// app.get('/signup', );

// app.get('/signin', (req, res) => {
//     res.render('signin');
// });



// let allCustomers = [];
// app.get('/signup',);

// app.post("/register",);

// app.get("/dashboard",);





app.listen(port, () => {
    console.log(`Server is running on ${port}`);
})