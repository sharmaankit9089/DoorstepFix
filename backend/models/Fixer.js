const mongoose = require('mongoose');

const fixerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  password: { type: String, required: true },
  city: { type: String, required: true },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  },
  created_at: {
    type: Date,
    default: Date.now
  }
});

// Virtual for id to match frontend expectation
fixerSchema.virtual('id').get(function(){
  return this._id.toHexString();
});

fixerSchema.set('toJSON', {
  virtuals: true,
  transform: (doc, ret) => {
    delete ret._id;
    delete ret.__v;
    delete ret.password; // Never return password
  }
});

module.exports = mongoose.model('Fixer', fixerSchema);
