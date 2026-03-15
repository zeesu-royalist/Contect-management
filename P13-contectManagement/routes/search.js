const express = require('express');
const router = express.Router();
const contects = require('../data/contects');

router.get('/search', (req, res) => {

    const search = req.query.search || "";
    const result = contects.filter(contact =>
        contact.name.toLowerCase().includes(search.toLowerCase())
    );

    res.send(`
    <h2>Contacts List</h2>
    <form>
        <input name='search' placeholder='Search Contact...' value="${search}">
        <button type='submit'>Search</button>
    </form>
    <table border="1" cellpadding="10" cellspacing="0">
        <tr>
            <th>Name</th>
            <th>Number</th>
            <th>Address</th>
        </tr>

        ${result.map(contact => `
            <tr>
                <td>${contact.name}</td>
                <td>${contact.number}</td>
                <td>${contact.address}</td>
            </tr>
        `).join("")}

    </table> <br>
    <a href='/'>Back to home</a>
`)
})

module.exports = router