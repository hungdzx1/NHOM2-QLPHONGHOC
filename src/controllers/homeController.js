const connection = require("../config/database");

const {
  getAllRooms,
  creatNewRooms,
  checkAccount,
  getUserByID,
} = require("../services/CRUD");

const getLogin = (req, res) => {
  return res.render("login.ejs");
};

const getAdmin = async (req, res) => {
  let room = await getAllRooms();
  // console.log(">>> Check: ", room);
  return res.render("adminPage.ejs", { listRooms: room });
};

const postRooms = async (req, res) => {
  return res.render("createRooms.ejs");
};

const postNewRooms = async (req, res) => {
  let Name = req.body.RName;
  let CreateBy = req.session.user.id;

  await creatNewRooms(Name, CreateBy);

  return res.redirect("/admin");
};

const postLogin = async (req, res) => {
  const {username, password} = req.body;

  let user = await checkAccount(username, password);

  console.log(">>> CHECK : ", username, password);

  if (!user) {
    return res.send("Sai TK OR MK!");
  }

  req.session.user = {
    id: user.idAccount,
    username: user.userName,
    role: user.role,
  };

  if(req.session.user.role === "ADMIN"){
    return res.redirect("/admin");
  }

  return res.redirect("/dashboard");
};

module.exports = {
  getLogin,
  getAdmin,
  postRooms,
  postNewRooms,
  postLogin,
};
