//metodos: index, show, update, store, destroy

// index: Listagem de sessoes
// show: Quando queremos lidar com uma unica sessao
// update: Quando queremos alterar algua sessao
// store: Criar uma sessao
// destroy: Quando queremos deletar uma sessao

import User from "../models/User";
import * as Yup from "yup";

class SessionController {
  async store(req, res) {
    const schema = Yup.object().shape({
      email: Yup.string().email().required(),
    });

    const { email } = req.body;

    if (!(await schema.isValid(req.body))) {
      res.status(400).json({ error: "Falha na validação." });
    }

    //Verifica se o Usuario existe no banco
    let user = await User.findOne({ email });
    if (!user) {
      //Cria o Usuario caso ele ainda não exista no banco
      user = await User.create({ email });
      return res.json({ user });
    }
    return res.json({ menssage: "Usuario Já registrado" });
  }
}
export default new SessionController();
