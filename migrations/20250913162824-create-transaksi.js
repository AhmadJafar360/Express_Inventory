'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('transaksi', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      barang_id: {
        type: Sequelize.INTEGER
      },
      tanggal: {
        type: Sequelize.DATE
      },
      tipe_transaksi: {
        type: Sequelize.ENUM('masuk', 'keluar')
      },
      user_id: {
        type: Sequelize.INTEGER
      },
    })
  },
  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('transaksi');
  }
};
