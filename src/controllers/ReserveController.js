import Reserve from "../models/Reserve";
import User from "../models/User";
import House from "../models/House";
import * as Yup from "yup";

class ReserveController {
  async index(req, res) {
    const { user_id } = req.headers;

    const reserves = await Reserve.find({ user: user_id }).populate([
      { path: "house" },
    ]);
    return res.json(reserves);
  }

  async store(req, res) {
    const schema = Yup.object().shape({
      date: Yup.date().required(),
    });

    const { user_id } = req.headers;
    const { date } = req.body;
    const { house_id } = req.params;

    if (!(await schema.isValid(req.body))) {
      res.status(400).json({ error: "Falha na validação." });
    }

    const house = await House.findById(house_id);
    if (!house) {
      return res.status(400).json({ error: "Casa não encontrada!" });
    }
    if (house.status !== true) {
      return res.status(400).json({ error: "Casa indisponivel!" });
    }

    const user = await User.findById(user_id);

    if (String(user._id) === String(house.user)) {
      return res.status(401).json({ error: "Reserva não permitida!" });
    }

    let reserve = await Reserve.create({
      date,
      user: user_id,
      house: house_id,
    });

    reserve = await reserve.populate([{ path: "house" }, { path: "user" }]);

    return res.json(reserve);
  }

  async destroy(req, res) {
    const { reserve_id } = req.body;
    const { user_id } = req.headers;

    const reserve = await Reserve.findById(reserve_id);
    if (!reserve) {
      return res.status(400).json({ error: "Reserva não encontrada!" });
    }
    if (String(user_id) !== String(reserve.user)) {
      return res.status(401).json({ error: "Usuario não tem acesso" });
    }

    await Reserve.findByIdAndDelete(reserve_id);
    return res.send();
  }
}
export default new ReserveController();
