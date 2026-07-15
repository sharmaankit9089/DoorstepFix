const mongoose = require('mongoose');

const formSubmissionSchema = new mongoose.Schema({
  brand: String,
  model: String,
  issue: String,
  name: String,
  phone: String,
  city: String,
  preferred_time: String,
  address: String,
  notes: String,
  cta_variant: String,
  price: { type: Number, default: 0 },
  status: {
    type: String,
    enum: ["new", "scheduled", "completed", "cancelled"],
    default: "new"
  },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'Fixer', default: null },
  fixerName: { type: String, default: null },
  created_at: {
    type: Date,
    default: Date.now
  }
}, { strict: false });

// Virtual for id to match frontend expectation
formSubmissionSchema.virtual('id').get(function(){
  return this._id.toHexString();
});
formSubmissionSchema.set('toJSON', {
  virtuals: true,
  transform: (doc, ret) => {
    delete ret._id;
    delete ret.__v;
  }
});

module.exports = mongoose.model('FormSubmission', formSubmissionSchema);
