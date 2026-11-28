import mongoose from 'mongoose';

const enquirySchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true, maxlength: 120 },
    businessName: { type: String, required: true, trim: true, maxlength: 160 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 200 },
    phone: { type: String, trim: true, maxlength: 40 },
    industry: { type: String, required: true, trim: true, maxlength: 80 },
    automationGoal: { type: String, required: true, trim: true, maxlength: 2000 },
    additionalInfo: { type: String, trim: true, maxlength: 4000 },
    status: { type: String, enum: ['new', 'contacted', 'qualified', 'closed'], default: 'new' },
    meta: { ip: String, userAgent: String },
  },
  { timestamps: true },
);

export const Enquiry = mongoose.model('Enquiry', enquirySchema);
