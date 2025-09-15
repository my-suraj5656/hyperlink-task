import Codes from "../../../../config/status_code.js";
import Country from "../../../../database/Models/Country/country.js";
import middleware from "../../../../middleware/headerValidator.js";

const countryModel = {
  async getAllCountries(req, res) {
    try {
      const countryData = await Country.find({});
      return middleware.sendApiResponse(
        res,
        Codes.SUCCESS,
        "Fetched Country Data Successfully",
        { countryData: countryData }
      );
    } catch (error) {
      return middleware.sendApiResponse(res, Codes.ERROR, error.message, null);
    }
  },
};

export default countryModel;
