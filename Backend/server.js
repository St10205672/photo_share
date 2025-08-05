import express from 'express';
import dotenv from 'dotenv';
import fs from'fs';
import https from'https'


//Load enviroment variables
dotenv.config();

//inialise the express app
const app = express();
const PORT = process.env.PORT || 5000;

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
//HTTPS
https.createServer(Options, app).listen(PORT, () => {
    console.log(`HTTPS Server is running on port ${PORT}`);
});
//start the server
//app.listen(PORT, () => {
    //console.log(`server is running on port ${PORT}`);

//});