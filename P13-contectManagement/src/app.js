const express = require('express');
const app = express();
const contects = require('../data/contects');

app.use(express.urlencoded({ extended: true }))

const homeRoute = require('../routes/home')
const addUserRoute = require('../routes/addContect')
const searchRoute = require('../routes/search')
const deleteRoute = require('../routes/delete')
const editRoute = require('../routes/edit')

app.use('/', homeRoute)
app.use('/', addUserRoute)
app.use('/', searchRoute)
app.use('/', deleteRoute)
app.use('/', editRoute)

module.exports = app;