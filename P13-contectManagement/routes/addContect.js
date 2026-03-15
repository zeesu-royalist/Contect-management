const express = require('express');
const router = express.Router();
const contects = require('../data/contects')

router.get('/add-contect', (req, res) => {

    const success = req.query.success;
    const error = req.query.error;

    res.send(`
        <h2>Enter Contacts</h2>
        <form>
            <input type='text' name='name' placeholder='Enter Name...'><br><br>
            <input type='number' name='number' placeholder='Enter Number...'><br><br>
            <input type='text' name='address' placeholder='Enter Address...'><br><br>
            <button type='submit'>Submit</button>
        </form>
        <a href='/'>Back to home </a>
        
        ${success ? "<p style='color:green'>Contact Saved Successfully</p>" : ""}
        ${error ? "<p style='color:red'>Something Went Wrong</p>" : ""}
    `)

    const { name, number, address } = req.query;

    if (name && number && address) {
        contects.push({ name, number, address })
    } console.log(contects)
})

module.exports = router;