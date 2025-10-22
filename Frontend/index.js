const express = require("express");
const bodyParser = require("body-parser");
const axios = require("axios");
const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.get("/", (req, res) => {
  res.send(`
    <form action="/submit" method="post">
      <input type="text" name="name" placeholder="Enter your name" />
      <button type="submit">Submit</button>
    </form>
  `);
});

app.post("/submit", async (req, res) => {
  try {
    const response = await axios.post("http://backend:5000/process", req.body);
    res.send(`Response from Flask: ${response.data.message}`);
  } catch (error) {
    res.send("Error connecting to Flask backend");
  }
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Frontend running on port ${PORT}`));
