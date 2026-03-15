const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.send(`
        <h2> Wellcome to contect book app </h2> <br> 
        <a href='/add-contect'>Add Contect</a> <br>
        <a href='/search'>Search Contect</a> <br>
        <a href='/delete'>Delete Contect</a> <br>
        <a href='/edit'>Edit Contect</a>  
    `)
})

module.exports = router;