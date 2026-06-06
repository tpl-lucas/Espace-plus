import mongoose from 'mongoose';

const responseSchema = new mongoose.Schema(
  {
    theoryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Theory',
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const ResponseModel = mongoose.models.ResponseModel || mongoose.model('ResponseModel', responseSchema);

export default ResponseModel