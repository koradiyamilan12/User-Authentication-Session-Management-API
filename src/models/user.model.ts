import bcrypt from 'bcrypt';
import type { Optional } from 'sequelize';
import { DataTypes, Model } from 'sequelize';

import { sequelize } from '../config/db.js';
import type { IUser } from '../interfaces/user.interface.js';

type UserCreationAttributes = Optional<IUser, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt'>;

class User extends Model<IUser, UserCreationAttributes> implements IUser {
  public id!: string;
  public name!: string;
  public email!: string;
  public password!: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
  public readonly deletedAt!: Date;
}

User.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { isEmail: true },
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: 'users',
    modelName: 'User',
    timestamps: true,
    paranoid: true,
    indexes: [
      {
        fields: ['email'],
        unique: true,
      },
    ],
    hooks: {
      beforeCreate: (user: User) => {
        user.password = bcrypt.hashSync(user.password, 10);
      },
      beforeUpdate: (user: User) => {
        if (user.changed('password')) {
          user.password = bcrypt.hashSync(user.password, 10);
        }
      },
    },
  },
);

export default User;
