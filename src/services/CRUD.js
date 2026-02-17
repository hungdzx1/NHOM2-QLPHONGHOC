const connection = require("../config/database");
const session = require("../config/session");

const getAllRooms = async () => {
  let [results, fiedls] = await connection.query("SELECT * FROM Rooms");
  return results;
};

const creatNewRooms = async (Name, CreateBy) => {
  let [results, fiedls] = await connection.query(
    `INSERT INTO Rooms (roomName, createBy)
        VALUES (?, ?)`,
    [Name, CreateBy],
  );
};

const checkAccount = async (username, password) => {
  try {
    let [results] = await connection.query(
      "SELECT * FROM Account WHERE userName = ? AND passWord = ?",
      [username, password],
    );

    if (results.length === 0) {
      return null;
    }

    return results[0];

    // res.send("Login success");
  } catch (err) {
    console.log(err);
    res.send("DB error");
  }
};

const getUserByID = async (ID) => {
    let [results] = await connection.query(
    "SELECT * FROM Account WHERE idAccount = ?",
    [ID],
  );

  let user = results && results.length > 0 ? results[0] : {};
  return user;
};

module.exports = {
  getAllRooms,
  creatNewRooms,
  checkAccount,
  getUserByID,
};
