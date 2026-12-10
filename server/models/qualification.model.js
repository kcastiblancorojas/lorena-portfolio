import mongoose from "mongoose";
// the education model (the assignment lets us call the collection "qualifications")
const QualificationSchema = new mongoose.Schema({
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
  institution: {
    type: String,
    trim: true,
  },
  description: {
    type: String,
    trim: true,
  },
});
// model "Qualification" is saved in the "qualifications" collection
export default mongoose.model("Qualification", QualificationSchema);