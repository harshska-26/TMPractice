const { ValidCharDetails } = require("../Utilities/util");

const CreateCharValFunc = (req, res, next) => {
    const requiredFields = [
    "id",
    "name",
    "ki",
    "maxKi",
    "race",
    "gender",
    "description",
    "image",
    "affiliation",
  ];

  const MissingFields = ValidCharDetails(requiredFields, req.body)

  if(MissingFields){
      res.status(400).json({
      Code:"0000",
      Message:"Successful",
      Missing: MissingFields
    })
    return;
  }
  next();
}

module.exports = {CreateCharValFunc}