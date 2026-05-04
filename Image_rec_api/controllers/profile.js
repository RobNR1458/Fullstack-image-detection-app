const handleGetProfile = (req, res, db) => {
  const { id } = req.params;
  db.select()
    .from("users")
    .where({ id })
    .then((user) => {
      if (user.length === 0) throw new Error("xd");
      console.log(user);
      res.json(user[0]);
    })
    .catch((err) => res.status(400).json("error getting user"));
};

module.exports = {
  handleGetProfile,
};
