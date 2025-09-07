const { Sequelize } = require('sequelize');
const config = require('./config'); 

const sequelize = new Sequelize(
  config.DB_NAME,      // rating_app
  config.DB_USER,      // postgres
  config.DB_PASSWORD,  // Mypostgre@456
  {
    host: config.DB_HOST || 'localhost',
    port: 5432,             
    dialect: 'postgres',
    logging: false,
  }
);

module.exports = sequelize;
