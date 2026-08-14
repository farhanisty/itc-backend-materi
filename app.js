const express = require("express")

const app = express();

const customMiddleware = (req, res, next) => {
  console.log("middleware berjalan");

  next();
}

app.get("/", customMiddleware, (req, res) => {
  res.json({
    name: "farhannivta"
  })
})

app.get("/about", (req, res) => {
  return res.send("ini halaman about get")
})

app.get("/users", (req, res) => {
  const { name, age } = req.query;

  console.log(name);
  console.log(age);

  return res.send("mengembalikan data user");
})

app.get("/users/:name", (req, res) => {
  const name = req.params.name;

  return res.send(`ini data ${name}`)
})

app.listen(3000, () => {
  console.log("Servernya sudah berjalan di port 3000")
})
