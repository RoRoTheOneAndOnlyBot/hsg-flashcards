const express = require("express");
const app = express();
app.get("/", (req, res) => res.json({message: "Hello from hsg-flashcards!", time: new Date()}));
app.listen(process.env.PORT || 3000);
