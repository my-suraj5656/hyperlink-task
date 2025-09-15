import mongoose from "mongoose";

const countrySchema = new mongoose.Schema({
  name: { type: String, required: true },
  nationality: { type: String },
  sortname: { type: String },
  calling_code: { type: String },
  currency_code: { type: String },
  currency_name: { type: String },
  currency_symbol: { type: String },
  status: { type: Number, default: 1 },
});

const Country = mongoose.model("Country", countrySchema);
export default Country;
