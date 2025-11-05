import { Cliente } from "../model/Cliente.js";
import type { Request, Response } from "express";

class ClienteController extends Cliente {

    static async todos(req: Request, res: Response): Promise<Response> {
        try {
            const listaClientes: Array<Cliente> | null = await Cliente.listarClientes();
            return res.status(200).json(listaClientes);

        } catch (error) {
            console.error(`Erro ao consultar modelo. ${error}`);
            return res.status(500).json({ mensagem: "Não foi possivel acessar a lista de clientes." });

        }
    }

    static async novo(req: Request, res: Response): Promise<Response> {
        try {
            const dadosRecebidosCliente = req.body;
            const respostaModelo = await Cliente.cadastrarCliente(dadosRecebidosCliente);

            if (respostaModelo) {
                return res.status(201).json({ mensagem: "Cliente cadastrado com sucesso." });

            } else {
                return res.status(400).json({ mensagem: "Erro ao cadastrar cliente." });
            }

        } catch (error) {
            console.error(`Erro no modelo. ${error}`);
            return res.status(500).json({ mensagem: "Não foi possível inserir o cliente" });
        }
    }

    static async deletar(req: Request, res: Response): Promise<any> {
    try {
      const idCliente = Number(req.params.id);
      if (isNaN(idCliente)) {
        return res.status(400).json({ mensagem: "ID inválido." });
      }

      const ok = await Cliente.deletarCliente(idCliente);

      if (!ok) {
        return res.status(404).json({ mensagem: "Cliente não encontrado." });
      }

      return res.status(200).json({ mensagem: "Cliente excluído com sucesso." });
    } catch (error) {
      console.error(`Erro ao deletar cliente: ${error}`);
      return res.status(500).json({ mensagem: "Erro ao deletar cliente." });
    }
  }

}

export default ClienteController;