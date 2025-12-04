const TeamMember = require('../../models/mongo/TeamMember');

const createMember = (data) => TeamMember.create(data);

const getMembers = () => TeamMember.find();

const getMemberById = (id) => TeamMember.findById(id);

const getMembersByIds = (ids = []) => TeamMember.find({ _id: { $in: ids } });

const updateMemberById = (id, data) =>
  TeamMember.findByIdAndUpdate(id, data, { new: true, runValidators: true });

const deleteMemberById = (id) => TeamMember.findByIdAndDelete(id);

module.exports = {
  createMember,
  getMembers,
  getMemberById,
  getMembersByIds,
  updateMemberById,
  deleteMemberById,
};
