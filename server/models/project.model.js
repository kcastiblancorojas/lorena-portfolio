import mongoose from "mongoose";
const ProjectSchema = new mongoose.Schema({
  title: {
    type: String,
    trim: true,
    required: "Title is required",
  },
  firstname: {
    type: String,
    trim: true,
  },
  lastname: {
    type: String,
    trim: true,
  },
  email: {
    type: String,
    trim: true,
    match: [/.+\@.+\..+/, "Please fill a valid email address"],
  },
  completion: {
    type: Date,
  },
  link: {
    type: String,
    trim: true,
  },
  // optional screenshot URL shown on the project card
  image: {
    type: String,
    trim: true,
  },
  description: {
    type: String,
    trim: true,
  },
});
// model "Project" is saved in the "projects" collection
export default mongoose.model("Project", ProjectSchema);