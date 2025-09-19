const mongoose = require("mongoose");
const { Schema } = mongoose;

const userSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    roles: [
      {
        workspace: { type: Schema.Types.ObjectId, ref: "Workspace" },
        role: {
          type: String,
          enum: ["Admin", "Manager", "Member"],
          default: "Member",
        },
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
