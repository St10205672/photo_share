import express from 'express';
import dotenv from 'dotenv';
import fs from'fs';
import https from'https'
import mongoose from 'mongoose';



//Load enviroment variables
dotenv.config();

//inialise the express app
const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = 'mongodb://localhost:27017/photoshare'


//Middleware to parse JSON bodies
app.use(express.json());

//Add basic route
app.get('/',( req, res ) => {
    res.send('Welcome to Photoshare API');
});

//use mkcert-generated certificates for HTTPS
const Options = {
    key : fs.readFileSync(`certs/localhost-key.pem`),
    cert: fs.readFileSync(`certs/localhost.pem`)
}

//Add mongoDB connection
mongoose.connect(MONGODB_URI,
{
}).then(() => console.log('MongoDB connected succesfully'))
.catch(err => console.error(`MongoDB connection error`,err));

//HTTPS
https.createServer(Options, app).listen(PORT, () => {
    console.log(`HTTPS Server is running on port ${PORT}`);
});

//start the server
//app.listen(PORT, () => {
    //console.log(`server is running on port ${PORT}`);

//});