'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('barang', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      nama: {
        type: Sequelize.STRING
      },
      kode: {
        type: Sequelize.STRING
      },
      stok: {
        type: Sequelize.INTEGER
      },
      lokasi_rak: {
        type: Sequelize.TEXT
      },

    });
  },
  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('barang');
  }
};
