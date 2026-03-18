const { DefaultFilePath } = require("./Constants/DefFilePath.Constant");
const { ReadJSON } = require("./Utilities/json.util");


const characters = ReadJSON(DefaultFilePath);

module.exports = {characters}