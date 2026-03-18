const express = require("express");
const { characters } = require("./characters");
const { CreateCharValFunc } = require("./Validations/CreateChar.validation");
const { CreateCharCtrlFunc } = require("./controllers/CreateChar.controller");
const app = express();
app.use(express.json());


app.get("/GetCharacters", (req, res) => {
    res.status(200).json(characters)
})

app.post("/CreateCharacter", CreateCharValFunc, CreateCharCtrlFunc)

PORT = 5000;

app.listen(5000, () => {
    console.log(`Server Listening on port ${PORT}`)
})