import express from "express";

const app = express();

app.use(express.static("public"));
app.set("view engine", "ejs");

app.get("/", (req, res) => {
  res.render("index.ejs");
});

app.get("/difference", (req, res) => {
  res.render("difference.ejs");
});

app.get("/invasion", (req, res) => {
  res.render("invasion.ejs");
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server running on port ${port}`);


});

export default app;
