const mongoose = require('mongoose');

const submittedProblemSchema = new mongoose.Schema({
  Id: { type: String, required: true },
  Description: { type: String, required: true },
  Solution: { type: String, required: true },
  submittedBy: { type: String, default: 'user' },
  status: { type: String, default: 'pending' }
});

module.exports = mongoose.model('SubmittedProblem', submittedProblemSchema);