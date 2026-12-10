import Project from "../models/project.model.js";

// POST /api/projects - add new project
const create = async (req, res) => {
  try {
    const project = new Project(req.body);
    await project.save();
    return res.status(201).json(project);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};

// GET /api/projects - get all projects
const list = async (req, res) => {
  try {
    const projects = await Project.find();
    return res.json(projects);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};

// GET /api/projects/:id - get project by id
const read = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ error: "Project not found" });
    return res.json(project);
  } catch (err) {
    return res.status(400).json({ error: "Could not retrieve project" });
  }
};

// PUT /api/projects/:id - update project by id
const update = async (req, res) => {
  try {
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, {
      returnDocument: "after",
      runValidators: true,
    });
    if (!project) return res.status(404).json({ error: "Project not found" });
    return res.json(project);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};

// DELETE /api/projects/:id - remove project by id
const remove = async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) return res.status(404).json({ error: "Project not found" });
    return res.json({ message: "Project deleted", project });
  } catch (err) {
    return res.status(400).json({ error: "Could not delete project" });
  }
};

// DELETE /api/projects - remove all projects
const removeAll = async (req, res) => {
  try {
    const result = await Project.deleteMany({});
    return res.json({ message: `${result.deletedCount} project(s) deleted` });
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};

export default { create, list, read, update, remove, removeAll };
