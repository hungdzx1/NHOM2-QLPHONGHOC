const express = require("express");
const {
  getLogin,
  getAdmin,
  postRooms,
  postNewRooms,
  postLogin
} = require("../controllers/homeController");

const router = express.Router();

router.get('/login', getLogin);

router.post('/login', postLogin);

router.get("/admin", getAdmin);

router.get('/create-rooms', postRooms);

router.post('/create-new-rooms', postNewRooms);


module.exports = router;
