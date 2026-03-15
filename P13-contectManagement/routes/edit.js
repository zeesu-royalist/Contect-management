const express = require("express");
const router = express.Router();
const contects = require('../data/contects')

router.get('/edit', (req, res) => {

    const edit = req.query.edit || "";
    const { name, number, address } = req.query;

    const editFound = contects.find(contact =>
        contact.name.toLowerCase().includes(edit.toLowerCase())
    );

    if (editFound && name && number && address) {
        editFound.name = name
        editFound.number = number
        editFound.address = address
    }

    res.send(`
        <h2>Edit Contacts</h2>
        <form>
            <input name='edit' placeholder='Name of Edit...' value="${edit}">
            <button type='submit'>Search</button>
        </form>

        ${editFound ? `<p> ${editFound.name} - ${editFound.number} - ${editFound.address} </p>` : ""}

        <h3>Edit here your contact</h3>
        <form>
            <input type='text' name='name' placeholder='New Name...' value="${editFound ? editFound.name : ""}"><br><br>
            <input type='number' name='number' placeholder='New Number...' value="${editFound ? editFound.number : ""}"><br><br>
            <input type='text' name='address' placeholder='New Address...' value="${editFound ? editFound.address : ""}"><br><br>
            <input type="hidden" name="edit" value="${edit}">
            <button type='submit'>Save</button>
        </form>
        <a href='/'>Back to home</a>
    `)
})

module.exports = router;