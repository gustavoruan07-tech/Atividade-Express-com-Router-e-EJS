const express = require("express");
const app = express();

const PORT = 3000;

app.set("view engine", "ejs");

const usersRouter = require("./routes/users");

app.use(express.json());

app.use((req, res, next) => {
  console.log(`Acessou: ${req.method} ${req.url}`);
  next();
});

app.get("/", (req, res) => {
  res.render("index");
});

app.get("/about", (req, res) => {
  res.render("about");
});

app.post("/data", (req, res) => {
  res.send("Página DATA (POST)");
});

app.use("/users", usersRouter);

app.use((req, res) => {
  res.status(404).render("error");
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
