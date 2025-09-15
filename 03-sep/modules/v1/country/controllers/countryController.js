import middleware from "../../../../middleware/headerValidator.js";
import countryModule from "../module/country_module.js";

const countryController = {
  // getall country
  async getAllCountry(req, res) {
    try {      
      return countryModule.getAllCountries(req, res);
    } catch (error) {
      return middleware.sendApiResponse(res, Codes.ERROR, error.message, null);
    }
  },
};

export default countryController;
