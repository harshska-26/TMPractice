const { characters } = require("../characters");
const { DefaultFilePath } = require("../Constants/DefFilePath.Constant");
const { DataService } = require("../Services/DataCollectionService");
const { WriteJSON } = require("../Utilities/json.util");

const CreateCharCtrlFunc = (req, res) => {
  const CharRes = DataService();
  const CharItems = CharRes.items;
  const payload = req.body;
  CharItems.push(payload)
  WriteJSON(DefaultFilePath, CharItems);
  res.status(200).json(characters);
};

module.exports = { CreateCharCtrlFunc };
