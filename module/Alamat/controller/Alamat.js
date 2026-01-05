import AlamatService from "../service/Alamat.js";
import response from "../../../utils/Response.js";
import { cekAlamatDTO } from "../dto/Alamat.js";

export default class AlamatController {
  constructor() {
    this.service = new AlamatService();
  }
  async cekAlamat(req, res) {
    try {
      //   console.log(req.body);
      const data = cekAlamatDTO.parse(req.body);
      const result = await this.service.cekAlamat(data);
      return response(200, result.code, result.message, res);
    } catch (error) {
      if (error.name === "ZodError") {
        return response(400, 0, error.message, res);
      }
      return response(500, 0, "Internal Server Error " + error.message, res);
    }
  }
}
