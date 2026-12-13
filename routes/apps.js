var express = require('express');
var router = express.Router();
var Cat = require('../models/cat').Cat;

/* GET users listing. */
router.get('/', function(req, res, next) {
    res.send('Новый маршрутизатор, для маршрутов, начинающихся с cats');
});

router.get("/:nick", async function(req, res, next) {
   var cats = await Cat.find({nick: req.params.nick});
   console.log(cats)
   if(!cats.length) return next(new Error("Нет такого приложения"))
       var cat = cats[0];
       res.render('program', {
           title: cat.title,
           picture: cat.avatar,
           desc: cat.desc
       })
});


module.exports = router;
