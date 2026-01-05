import express from "express";
import AlamatRoutes from "./module/Alamat/routes.js";
import bodyParser from "body-parser";

const app = express();
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(AlamatRoutes(express));

app.listen(port, () => {
  console.log(`app run at port ${port}`);
});
