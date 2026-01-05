import AlamatRepos from "../repositories/Alamat.js";

export default class AlamatService {
  constructor() {
    this.repos = new AlamatRepos();
  }
  findText(datas, keyword) {
    return datas.find((p) => p.text === keyword) || null;
  }

  async cekAlamat(req) {
    try {
      const provinsis = await this.repos.getProvinces();
      const provinsi = this.findText(provinsis, req.provinsi);
      if (!provinsi) return { code: 0, message: "tidak sesuai provinsi" };

      const cities = await this.repos.getCities(provinsi.id);
      const cekCities = this.findText(cities, req.kabkota);
      if (!cekCities) return { code: 0, message: "tidak sesuai kota" };

      return { code: 1, message: "sesuai" };
    } catch (err) {
      throw new Error(err.message);
    }
  }
}
