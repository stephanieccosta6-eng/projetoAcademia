const express = require('express');
const router = express.Router();

router.post('/registrar', (req, res) => res.status(201).json({ msg: "OK" }));
router.post('/login', (req, res) => res.status(200).json({ token: "fake-jwt" }));

module.exports = router;