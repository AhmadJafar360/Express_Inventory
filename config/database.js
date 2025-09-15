import { Sequelize } from "sequelize";

const db = new Sequelize("stok_barang", "root", "", {
  host: "127.0.0.1",
  dialect: "mysql",
});

export default db;