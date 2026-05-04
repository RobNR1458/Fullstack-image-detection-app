const { clarifaiRequest } = require("../clarifaiConfig.js");

const handleApiCall = async (req, res, pat) => {
  try {
    const clarifaiResponse = await clarifaiRequest(req.body.input, pat);
    res.json(clarifaiResponse);
  } catch (err) {
    console.log(err);
    res.status(400).json("Unable to work with API");
  }
};

const handleImage = (req, res, db) => {
  const { id } = req.body;
  db("users")
    .where("id", "=", id)
    .increment("entries", 1)
    .returning("entries")
    .then((entries) => {
      res.json(entries[0].entries);
    })
    .catch((err) => res.status(400).json("Unable to get entries"));
};
module.exports = {
  handleImage,
  handleApiCall,
};
