import User from "../models/user.model.js";

// never send the encrypted password or salt back to the client
const hideSecrets = (user) => {
  user.hashed_password = undefined;
  user.salt = undefined;
  return user;
};

// POST /api/users - add new user (sign up)
const create = async (req, res) => {
  try {
    delete req.body.role; // nobody can choose their own role on sign up
    const user = new User(req.body);
    await user.save();
    return res.status(201).json(hideSecrets(user));
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};

// GET /api/users - get all users
const list = async (req, res) => {
  try {
    const users = await User.find().select("name email role created updated");
    return res.json(users);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};

// runs for every route with :userId and puts the user in req.profile
const userByID = async (req, res, next, id) => {
  try {
    const user = await User.findById(id);
    if (!user) return res.status(404).json({ error: "User not found" });
    req.profile = user;
    next();
  } catch (err) {
    return res.status(400).json({ error: "Could not retrieve user" });
  }
};

// GET /api/users/:userId - get user by id
const read = (req, res) => {
  return res.json(hideSecrets(req.profile));
};

// PUT /api/users/:userId - update user by id
const update = async (req, res) => {
  try {
    delete req.body.role; // nobody can promote themselves to admin
    const user = Object.assign(req.profile, req.body);
    user.updated = Date.now();
    await user.save();
    return res.json(hideSecrets(user));
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};

// DELETE /api/users/:userId - remove user by id
const remove = async (req, res) => {
  try {
    const user = req.profile;
    await user.deleteOne();
    return res.json({ message: "User deleted", user: hideSecrets(user) });
  } catch (err) {
    return res.status(400).json({ error: "Could not delete user" });
  }
};

// DELETE /api/users - remove all users
const removeAll = async (req, res) => {
  try {
    const result = await User.deleteMany({});
    return res.json({ message: `${result.deletedCount} user(s) deleted` });
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};

export default { create, list, userByID, read, update, remove, removeAll };