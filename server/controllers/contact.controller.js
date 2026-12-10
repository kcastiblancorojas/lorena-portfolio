import Contact from "../models/contact.model.js";

// POST /api/contacts - add new contact
const create = async (req, res) => {
  try {
    const contact = new Contact(req.body);
    await contact.save();
    return res.status(201).json(contact);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};

// GET /api/contacts - get all contacts
const list = async (req, res) => {
  try {
    const contacts = await Contact.find();
    return res.json(contacts);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};

// GET /api/contacts/:id - get contact by id
const read = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);
    if (!contact) return res.status(404).json({ error: "Contact not found" });
    return res.json(contact);
  } catch (err) {
    return res.status(400).json({ error: "Could not retrieve contact" });
  }
};

// PUT /api/contacts/:id - update contact by id
const update = async (req, res) => {
  try {
    const contact = await Contact.findByIdAndUpdate(req.params.id, req.body, {
      returnDocument: "after",
      runValidators: true,
    });
    if (!contact) return res.status(404).json({ error: "Contact not found" });
    return res.json(contact);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};

// DELETE /api/contacts/:id - remove contact by id
const remove = async (req, res) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);
    if (!contact) return res.status(404).json({ error: "Contact not found" });
    return res.json({ message: "Contact deleted", contact });
  } catch (err) {
    return res.status(400).json({ error: "Could not delete contact" });
  }
};

// DELETE /api/contacts - remove all contacts
const removeAll = async (req, res) => {
  try {
    const result = await Contact.deleteMany({});
    return res.json({ message: `${result.deletedCount} contact(s) deleted` });
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};

export default { create, list, read, update, remove, removeAll };
