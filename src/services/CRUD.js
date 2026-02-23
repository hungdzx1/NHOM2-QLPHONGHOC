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

const getFullAcc = async () => {
  let [results] = await connection.query("SELECT * FROM Account");
  return results;
};

const getUserByUS = async (US) => {
  let [results] = await connection.query(
    "SELECT userName FROM Account WHERE userName = ?",
    [US],
  );
  return results;
};

const GetRoomByName = async (name) => {
  let [results] = await connection.query(
    "SELECT roomName FROM Rooms WHERE roomName = ?",
    [name],
  );

  return results;
};

const CreateAcc = async (usr, pass, name, role) => {
  let [results] = await connection.query(
    `INSERT INTO Account (userName, passWord, fullName, role) 
    VALUES (?, ?, ?, ?)`,
    [usr, pass, name, role],
  );
};

const getRoomByID = async (ID) => {
  let [results] = await connection.query(
    "SELECT * FROM Rooms WHERE idRooms = ?",
    [ID],
  );

  let room = results && results.length > 0 ? results[0] : {};
  return room;
};

const UpdateRooms = async (ID, name, stt) => {
  let [results] = await connection.query(
    `UPDATE Rooms
          SET roomName = ?,
          isAvailable = ?
          WHERE idRooms = ?`,
    [name, stt, ID],
  );
};

const DeleteRoomById = async (id) => {
  let [results] = await connection.query(
    `DELETE FROM Rooms
    WHERE idRooms = ?`,
    [id],
  );
};

const DeleteAccById = async (id) => {
  let [results] = await connection.query(
    `DELETE FROM Account
    WHERE idAccount = ?`,
    [id],
  );
};

const updateAccoutById = async (id, pass, role, name) => {
  let [results] = await connection.query(
    `UPDATE Account
    SET passWord = ?,
    role = ?, 
    fullName = ?
    WHERE idAccount = ?`,
    [pass, role, name, id],
  );
};

const CheckBookingRoom = async (id) => {
  let [rows] = await connection.query(
    `SELECT * FROM Bookings WHERE RoomsID = ?`,
    [id],
  );

  let room = rows && rows.length > 0 ? rows[0] : {}; 

  return room;
}

const CheckTimeBookings = async (id, start, end) => {
  let [rows] = await connection.query(
    `SELECT * FROM Bookings
    WHERE RoomsID = ?
    AND Status IN ('PENDING','APPROVED')
    AND (
       StartTime < ?
      AND endTime > ?
      )`,
    [id, start, end],
  );

  let check = rows && rows.length > 0 ? rows[0] : {}; 

  return check;
}

const Bookings = async (id, idr, stTime, endT) => {
  let [rows] = await connection.query(
    `INSERT INTO Bookings 
    (UserID, RoomsID, StartTime, endTime, Status)
    VALUES
    (?, ?, ?, ?, 'PENDING')`,
    [id, idr, stTime, endT],
  );
}

module.exports = {
  getAllRooms,
  creatNewRooms,
  checkAccount,
  getUserByID,
  getFullAcc,
  getUserByUS,
  CreateAcc,
  getRoomByID,
  UpdateRooms,
  DeleteRoomById,
  GetRoomByName,
  DeleteAccById,
  updateAccoutById, CheckBookingRoom, CheckTimeBookings,
  Bookings,
};
