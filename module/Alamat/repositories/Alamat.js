import axios from "axios";
import config from "../../../config/config.js";

export default class AlamatRepos {
  async getProvinces() {
    try {
      const { data } = await axios.get(`${config.url}/provinsi/get/`);
      //   console.log(data);
      return data.result;
    } catch (err) {
      throw new Error("error getting provinces datas " + err.message);
    }
  }
  async getCities(id) {
    try {
      const { data } = await axios.get(`${config.url}/kabkota/get/`, {
        params: { d_provinsi_id: id },
      });
      return data.result;
    } catch (err) {
      throw new Error("error getting cities datas" + err.message);
    }
  }
}
