const router = require('express').Router()
const Dessert = require('../models/Dessert')

// READ: All Desserts
router.get('/', async (req, res) => {
    const allDesserts = await Dessert.find() 
    res.render('all-desserts.ejs', { allDesserts: allDesserts })
})

// CREATE: A New Dessert
router.get('/new',(req,res)=>{
    res.render('create-dessert.ejs')
})

router.post('/',async(req,res)=>{
    if (req.body.isAvailable){
        req.body.isAvailable = true
    }
    else{
        req.body.isAvailable = false
    }
    const createdDessert = await Dessert.create(req.body)
    res.redirect('/desserts')
})

// READ: One Dessert (by id)
router.get('/:id', async (req, res) => {
    const oneDessert = await Dessert.findById(req.params.id) 
    res.render('dessert-details.ejs', { oneDessert: oneDessert })
})

// UPDATE: An Existing Dessert (by id)
router.get('/:id/edit', async (req, res) => {
    const oneDessert = await Dessert.findById(req.params.id) 
    res.render('update-dessert.ejs', { oneDessert: oneDessert })
})

router.post('/:id/edit',async(req,res)=>{
    if (req.body.isAvailable){
        req.body.isAvailable = true
    }
    else{
        req.body.isAvailable = false
    }
    const updatedDessert = await Dessert.findByIdAndUpdate(req.params.id, req.body)
    res.redirect('/desserts')
})

// DELETE: An Existing Dessert (by id)
router.post('/delete/:id', async(req,res)=>{
    const deletedDessert = await Dessert.findByIdAndDelete(req.params.id)

    res.redirect('/desserts')
    
})

module.exports = router