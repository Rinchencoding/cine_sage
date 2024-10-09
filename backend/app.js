require("express-async-errors");
const express = require("express");
const cors = require("cors");
require("./db");
const app = express();
app.use(cors());
app.use(express.json());

app.listen(8000, () => {
  console.log("the port is listening on port 8000");
});
