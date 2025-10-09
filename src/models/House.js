import { Schema, model } from "mongoose";
const HouseSchema = new Schema(
  {
    thumbnaial: String,
    description: String,
    price: Number,
    location: String,
    status: Boolean,
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
  },
  {
    toJSON: {
      virtuals: true,
    },
  }
);

HouseSchema.virtual("thumbnaial_url").get(function () {
  return `http://localhost:7000/files/${this.thumbnaial}`;
});
export default model("House", HouseSchema);
