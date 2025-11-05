import { DatabaseModel } from "./DatabaseModel.js";

export class Cliente {
  private idCliente?: number;  
  private nome: string;
  private cpf: string;

  constructor(_nome: string, _cpf: string) {    
    this.nome = _nome;
    this.cpf = _cpf;
  }

  // ========== GETTERS ==========
  public getIdCliente(): number | undefined { return this.idCliente; }
  public getCpf(): string { return this.cpf; }
  public getNome(): string { return this.nome; }

  // ========== SETTERS ==========
  public setIdCliente(_idCliente: number): void { this.idCliente = _idCliente }
  public setCpf(_cpf: string): void { this.cpf = _cpf; }
  public setNome(_nome: string): void { this.nome = _nome; }

  // ========== READ ==========
  static async listarClientes(): Promise<Array<Cliente> | null> {
    const db = new DatabaseModel();
    const client = db["_client"];

    try {
      await client.connect();
      const querySelectClientes = `SELECT * FROM cliente;`;
      const respostaBD = await client.query(querySelectClientes);

      const listaDeClientes: Array<Cliente> = respostaBD.rows.map((clienteBD) => {
        const novoCliente = new Cliente(clienteBD.nome, clienteBD.cpf);
        novoCliente.setIdCliente(clienteBD.id_cliente);
        return novoCliente;
      });

      return listaDeClientes;
    } catch (error) {
      console.error(`Erro na consulta ao banco de dados. ${error}`);
      return null;
    } finally {
      await client.end();
    }
  }

  // ========== CREATE ==========
  static async cadastrarCliente(cliente: Cliente): Promise<boolean> {
    const db = new DatabaseModel();
    const client = db["_client"];

    try {
      await client.connect();
      const queryInsertCliente = `
        INSERT INTO cliente (nome, cpf)
        VALUES ($1, $2)
        RETURNING id_cliente;
      `;

      const result = await client.query(queryInsertCliente, [
        cliente.nome.toUpperCase(),
        cliente.cpf
      ]);

      if (result.rows.length > 0) {
        console.log(`Cliente cadastrado com sucesso. ID: ${result.rows[0].id_cliente}`);
        return true;
      }

      return false;
    } catch (error) {
      console.error(`Erro ao cadastrar cliente: ${error}`);
      return false;
    } finally {
      await client.end();
    }
  }

  // ========== DELETE ==========
  static async deletarCliente(idCliente: number): Promise<boolean> {
    const db = new DatabaseModel();
    const client = db["_client"];

    try {
      await client.connect();

      const queryDelete = `DELETE FROM cliente WHERE id_cliente = $1;`;
      const result = await client.query(queryDelete, [idCliente]);

      // rowCount indica quantas linhas foram afetadas
      return (result?.rowCount ?? 0) > 0;
    } catch (error) {
      console.error(`Erro ao deletar cliente: ${error}`);
      throw error;
    } finally {
      await client.end();
    }
  }
}
