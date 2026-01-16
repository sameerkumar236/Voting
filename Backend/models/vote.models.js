import mongoose from "mongoose";

const voteSchema = new mongoose.Schema({
  userId: { type: String, unique: true },
  candidateId: String
});

export default mongoose.model("Vote", voteSchema);
