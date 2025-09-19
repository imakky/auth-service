const mongoose = require("mongoose");
const { Schema } = mongoose;

const workspaceSchema = new Schema(
  {
    name: { type: String, required: true },
    description: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Workspace", workspaceSchema);
