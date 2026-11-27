import mongoose  from "mongoose";

const userSchema = new mongoose.Schema(
  {
    user_name: {
      type: String,
      required: true,
      unique: true,
      minLength: 3,
      maxLength: 12,
    },

    password: { type: String, required: true, select: false }, //select: false means a query never returns the password by accident. Save the file.

    age: { type: Number, required: true, min: 1 },

    role: {
      type: String,
      enum: ["manager", "employee", "intern"],
      default: "employee",
    },
  },
  { timestamps: true }
);

export const User= mongoose.model('User',userSchema);