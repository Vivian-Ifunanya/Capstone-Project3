import express from "express";
import bodyParser from "body-parser"

const app = express();
const port = 3000;

app.set("view engine", "ejs"); 
app.use(express.static("public"));

app.use(bodyParser.urlencoded({ extended: true }));


app.get("/", (req, res) => {
  res.render("index");
});


app.get("/about", (req, res) => {
  res.render("about");
});

app.get("/service", (req, res) => {
  res.render("service");
});

app.get("/contact", (req, res) => {
  res.render("contact", {name:null, comment:null});
});

app.post("/contact", (req, res) => {
  const name = req.body.name;
  const comment = req.body.text;

  res.redirect(`/thankyou?name=${encodeURIComponent(name)}&comment=${encodeURIComponent(comment)}`);
});

app.get("/thankyou", (req, res) => {
  const name = req.query.name;
  const comment = req.query.comment;
  res.render("thankyou", { name, comment });
});



app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});