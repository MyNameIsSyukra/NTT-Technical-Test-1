import AlamatController from "./controller/Alamat.js";

export default function AlamRoutes(express) {
  const router = express.Router();
  const controller = new AlamatController();

  router.route("/cekAlamat").post((req, res) => controller.cekAlamat(req, res));
  return router;
}
