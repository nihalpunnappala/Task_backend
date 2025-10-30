const dontenv = require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connect= require("./DB/db");
const route = require('./Route/routes');






const app = express();
app.use(cors());
app.use(express.json());
app.use(route);




const PORT =  3000||process.env.PORT;


app.listen(PORT, () => {
    console.log(`Server is running on port`, PORT);
});