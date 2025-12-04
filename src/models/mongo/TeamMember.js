const mongoose = require('mongoose');

const teamMemberSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Member name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
    },
    role: {
      type: String,
      required: [true, 'Member role is required'],
      trim: true,
      minlength: [2, 'Role must be at least 2 characters'],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('TeamMember', teamMemberSchema);
