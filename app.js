const express = require('express');
const path = require('path');

const userRouter = require('./routes/user.routes');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

const session = require("express-session");

app.use(session({
  secret: "secret-key",
  resave: false,
  saveUninitialized: false,
  cookie : {
    secure: false,
    httpOnly : true
  }
}));

app.use((req, res, next) => {
  res.locals.user = req.session.user || null;
  next();
});

app.use(express.static("public"));

app.use('/', userRouter);
app.get("/", (req, res) => {
    res.redirect("/home");
});


module.exports = app;
