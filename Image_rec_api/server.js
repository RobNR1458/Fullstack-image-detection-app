const express = require("express");
const app = express();
const bcrypt = require("bcrypt-nodejs");
const cors = require("cors");
const knex = require("knex");
require("dotenv").config({ quiet: true });
const register = require("./controllers/register.js");
const signIn = require("./controllers/signIn.js");
const profile = require("./controllers/profile.js");
const image = require("./controllers/image.js");
const { DB_PASSWORD, CLARIFAI_PAT } = process.env;

//---------------CONFIGURING KNEX--------------------------
const db = knex({
  client: "pg",
  connection: {
    host: "127.0.0.1",
    port: 5432,
    user: "robdev",
    password: DB_PASSWORD,
    database: "smart-brain",
  },
});

//-----------------------------------------------------------
/* db.select("*")
  .from("users")
  .then((data) => console.log(data)); */
//---------------HARDCODED USERS---------------------------
//!vars dont persist across server restarts, thats why we need a database
//!Another painpoint is that we should need to loop thorugh all the users to find one
/* const db = {
  users: [
    {
      id: "123",
      name: "John",
      email: "john@gmail.com",
      password: "cookies",
      entries: 0,
      joined: new Date(),
    },
    {
      id: "124",
      name: "Sally",
      email: "sally@gmail.com",
      password: "bananas",
      entries: 0,
      joined: new Date(),
    },
  ],
  login: [
    {
      id: "987",
      hash: "",
      email: "john@gmail.com",
    },
  ],
}; */
//-------------------------------------------------------------

app.use(express.json()); //middleware for body parsing
app.use(cors()); //middleware for handling cors policy
//------------------------ENDPOINTS-------------------------------
app.get("/", (req, res) => {
  res.json("success");
});

app.post("/signin", (req, res) => {
  signIn.handleSignIn(req, res, db, bcrypt);
});

app.post("/register", (req, res) => {
  register.handleRegister(req, res, db, bcrypt);
});

app.get("/profile/:id", (req, res) => {
  profile.handleGetProfile(req, res, db);
});

app.put("/image", (req, res) => {
  image.handleImage(req, res, db);
});

app.post("/imageurl", (req, res) => {
  image.handleApiCall(req, res, CLARIFAI_PAT);
});

//------------------------------------------------------------------

app.listen(3000, () => {
  console.log("app is running on port 3000");
});

/* PLANNING API
ROUTES:
/ --> res = this is working
/signin --> POST | res=success/fail
/resgister --> POST | res = user object
/profile/:userId --> GET | res = user
/image --> PUT | res = user
*/
