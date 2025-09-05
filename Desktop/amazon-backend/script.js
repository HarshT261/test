const express = require ("express");
const productsRouter = require ('./routes/productsRoutes.js');
const app = express();
const test = require('./models/productsModel.js');
const mongoose = require("mongoose");

app.use('/api/products', productsRouter);

const url = "mongodb+srv://$_USERNAME_$:$_PASSWORD_$@cluster0.fbqhcay.mongodb.net/$_DB_NAME_$?retryWrites=true&w=majority&appName=Cluster0";
const databaseUser = 'Harsh261';
const databasePassword = 'divyeandrashi';
const databaseName = 'Amazon-Backend';

let dbLink = url.replace("$_USERNAME_$", databaseUser);
 dbLink = dbLink.replace("$_PASSWORD_$", databasePassword);
 dbLink = dbLink.replace("$_DB_NAME_$", databaseName);

mongoose.connect(dbLink)
.then(
    ()=> console.log('----Database Connected----')

);

 app.listen(1400,
    () => console.log('----App Started----')
    );