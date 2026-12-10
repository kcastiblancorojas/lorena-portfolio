import Qualification from "../models/qualification.model.js";

// POST /api/qualifications - add new qualification
const create = async (req, res) => {
  try {
    const qualification = new Qualification(req.body);
    await qualification.save();
    return res.status(201).json(qualification);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};

// GET /api/qualifications - get all qualifications
const list = async (req, res) => {
  try {
    const qualifications = await Qualification.find();
    return res.json(qualifications);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};

// GET /api/qualifications/:id - get qualification by id
const read = async (req, res) => {
  try {
    const qualification = await Qualification.findById(req.params.id);
    if (!qualification)
      return res.status(404).json({ error: "Qualification not found" });
    return res.json(qualification);
  } catch (err) {
    return res.status(400).json({ error: "Could not retrieve qualification" });
  }
};

// PUT /api/qualifications/:id - update qualification by id
const update = async (req, res) => {
  try {
    const qualification = await Qualification.findByIdAndUpdate(
      req.params.id,
      req.body,
      { returnDocument: "after", runValidators: true }
    );
    if (!qualification)
      return res.status(404).json({ error: "Qualification not found" });
    return res.json(qualification);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};

// DELETE /api/qualifications/:id - remove qualification by id
const remove = async (req, res) => {
  try {
    const qualification = await Qualification.findByIdAndDelete(req.params.id);
    if (!qualification)
      return res.status(404).json({ error: "Qualification not found" });
    return res.json({ message: "Qualification deleted", qualification });
  } catch (err) {
    return res.status(400).json({ error: "Could not delete qualification" });
  }
};

// DELETE /api/qualifications - remove all qualifications
const removeAll = async (req, res) => {
  try {
    const result = await Qualification.deleteMany({});
    return res.json({
      message: `${result.deletedCount} qualification(s) deleted`,
    });
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};

export default { create, list, read, update, remove, removeAll };
