import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  rollNo: {
    type: Number,
    required: true,
    unique: true,
  },
  branch: String,
  year: Number,
});

const Student = mongoose.model("Student", studentSchema);
export default Student;
