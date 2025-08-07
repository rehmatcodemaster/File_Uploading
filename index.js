const path = require('path');
const express = require('express');
const multer = require('multer');

const app = express();
const PORT = 3000;

// Configure multer with custom storage
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        return cb(null, 'uploads'); // ✅ make sure 'uploads' folder exists
    },
    filename: function (req, file, cb) {
        return cb(null, Date.now() + path.extname(file.originalname)); // e.g., 1754585757106.JPG
    }
});

const upload = multer({ storage: storage });

// Set EJS as the view engine and configure views directory
app.set('view engine', 'ejs');
app.set('views', path.resolve('./views'));
app.use(express.urlencoded({ extended: false }));

// Render homepage
app.get('/', (req, res) => {
    return res.render('homepage');
});

     

// Handle file upload
app.post('/upload', upload.single('profileImg'), (req, res) => {
    console.log(req.body); // form fields
    console.log(req.file); // uploaded file metadata
    return res.redirect('/');
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
