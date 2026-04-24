module.exports = async (req, res) => {
  const { username, password } = req.body;

  if (username === "admin" && password === "224466") {
    return res.json({ success: true });
  }

  res.status(401).json({ success: false });
};