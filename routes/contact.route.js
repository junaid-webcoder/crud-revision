import express from "express"
const router = express.Router()

import contact from "../models/contact.models.js"
import {home, showContact, editContact, updateContact, addContact, storeContact, deleteContact } from "../controller/contact.controller.js"

//routes
router.get('/', home)
router.get('/show-contact/:id', showContact)
router.get('/edit-contact/:id', editContact)
router.post('/update-contact/:id', updateContact)
router.get('/add-contact', addContact)
router.post('/store-contact', storeContact)
router.get('/delete-contact/:id', deleteContact)


export default router