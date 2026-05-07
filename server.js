const express = require('express');
const bodyParser = require('body-parser');
const todoRouter = require('./routes/todo.routes');
const dotenv = require('dotenv');
const db = require('./db');

const app = express();

dotenv.config();

app.use(bodyParser.json());

db.connect((error) => {
    if(error){
        console.log('Connection failed');
    } else {
        console.log('Connection initiated')
    }
});


app.use('/', todoRouter);

app.listen(5000, () => {
    console.log('Server is running on Port 5000.');
});