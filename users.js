const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.render("users");
});

router.get("/signin", (req, res) => {
  res.render("signin");
});

router.get("/signup", (req, res) => {
  res.render("signup");
});

router.get("/:userid", (req, res) => {
  const userid = req.params.userid;

  if (!userid) {
    return res.redirect("/users/signup");
  }

  res.send(`Bem-vindo, usuário ${userid}`);
});

module.exports = router;
