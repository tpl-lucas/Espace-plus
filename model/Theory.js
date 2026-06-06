import mongoose from 'mongoose';

const theorySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      required: false,
    },
    likes: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const Theory = mongoose.models.Theory || mongoose.model('Theory', theorySchema);

export default Theory;