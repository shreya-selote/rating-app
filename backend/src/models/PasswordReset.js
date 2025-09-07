const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const User = require("./User");

const PasswordReset = sequelize.define(
  "PasswordReset",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    token: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    expires_at: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  },
  {
    tableName: "password_resets",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: false, 
  }
);


User.hasMany(PasswordReset, { foreignKey: "user_id", onDelete: "CASCADE" });
PasswordReset.belongsTo(User, { foreignKey: "user_id" });

module.exports = PasswordReset;
