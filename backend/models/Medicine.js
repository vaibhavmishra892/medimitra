import mongoose from 'mongoose';

const medicineSchema = new mongoose.Schema({
  store: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'Store',
  },
  name: {
    type: String,
    required: true,
  },
  manufacturer: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
    default: 0,
  },
  // ✅ FIX: Quantity field added
  quantity: {
    type: Number,
    required: true,
    default: 0, 
  },
  // ✅ FIX: In Stock status field added
  inStock: {
    type: Boolean,
    default: false, 
  },
  // Field to distinguish between seeder data and real pharmacy data
  isSeederData: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true,
});

const Medicine = mongoose.model('Medicine', medicineSchema);
export default Medicine;