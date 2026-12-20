import contact from "../models/contact.models.js"

export const home = async (req, res) => {
    const getData = await contact.find()
    res.render('home', {getData})
}

export const showContact =async (req, res) =>{
      // console.log("we are in show contact function.")
    const getVal = await contact.findOne({ _id:req.params.id })
    //res.send(getVal)
    res.render('show-contact', {getVal})
}

export const editContact = async (req, res) =>{
    const getVal = await contact.findOne({ _id: req.params.id })
    res.render('edit-contact', {getVal})
}

export const updateContact = async (req, res) =>{

    try {
            const data = await contact.updateOne({
                _id: req.params.id
            },

            {
                first_name: req.body.first_name,
                last_name: req.body.last_name,
                email: req.body.email,
                mobile_no: req.body.mobile_no,
                address: req.body.address
            })
            if(!data){
                res.status(404).send("not found id")
            }
            // const { first_name, last_name, email, mobile_no, address } = req.body
            // const data = await contact.findByIdAndUpdate(req.params.id, { first_name, last_name, email, mobile_no, address })
            res.redirect('/')
    } catch (error) {
        console.log(error)
        res.send(error)
    }
   
}
export const addContact = (req, res) =>{
    res.render('add-contact')
}
export const storeContact = (req, res) =>{
    // const data = {
    //     "first_name": req.body.first_name,
    //     "last_name": req.body.last_name,
    //     "email": req.body.email,
    //     "mobile_no": req.body.mobile_no,
    //     "address": req.body.address
    // }
   // contact.insertOne(data)
   contact.create(req.body)
    res.redirect('/')
}

export const deleteContact = async (req, res) => {
    try {
        const deleteValue = await contact.findByIdAndDelete(req.params.id)   
        if(!deleteValue){
            res.status(404).send('Contact not found')
        } 
         res.redirect('/')
    } catch (error) {
        res.status(500).send("Internal server error")
    }
}