var express = require('express');
var router = express.Router();

/* GET users listing. */
router.get('/', function(req, res, next) {
  res.send('respond with a resource');
});

router.get('/:id', function(req, res, next) {
  res.send('The user id is: 0000');
});

router.post('/', function(req, res, next) {
    res.send('The user was created');
})


module.exports = router;
