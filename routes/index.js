var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

/* Страница Программ*/
router.get('/pr_pro', function(req, res, next) {
    res.render('program', {
        title: "Premier Pro",
        picture: "images/pro.png",
        desc: "Профессиональная программа для монтажа видео, универсальная и легка в освоении."
    });
});

router.get('/davinci', function(req, res, next) {
    res.render('program', {
        title: "DaVinci Resolve",
        picture: "images/DaVinci.png",
        desc: "Профессиональная программа для монтажа видео, конкурент премьера, лучшая светокоррекция, и качество на высоте."
    });
});

router.get('/final_cut', function(req, res, next) {
    res.render('program', {
        title: "Final Cut",
        picture: "images/final-cut.png",
        desc: "Профессиональная программа для монтажа видео к сожелению только на Mac, но она идеально справляеться с задачами как остальные."
    });
});

module.exports = router;
