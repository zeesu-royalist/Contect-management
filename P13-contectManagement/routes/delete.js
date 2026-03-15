const express = require('express');
const router = express.Router();
let contects = require('../data/contects')

router.get('/delete', (req, res) => {

    const Delete = req.query.Delete || "";

    if (Delete) {
        const filtered = contects.filter(contact =>
            !contact.name.toLowerCase().includes(Delete.toLowerCase())
        );

        contects.length = 0;          // old array empty
        contects.push(...filtered);   // new data add
    }

    res.send(`
        <h2>Delete Contacts</h2>
        <form>
            <input name='Delete' placeholder='Delete Person Name...' value="${Delete}">
            <button type='submit'>Delete</button>
        </form> 
        <a href='/'>Back to home</a> 
    `)
})

module.exports = router;