import mongoose, { Schema, models, model } from "mongoose";

const ArticleSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
    },
    explanation: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      required: true,
    },
    date: {
      type: String,
      required: true,
      index: true,
      unique: true, // 1 article par jour
    },
    source: {
      type: String,
      enum: ["NASA"],
      required: true,
    },
  },
  {
    timestamps: true, 
  }
);

const Article = models.Article || model("Article", ArticleSchema);

export default Article;