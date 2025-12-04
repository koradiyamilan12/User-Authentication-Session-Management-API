import type { Optional } from 'sequelize';
import { DataTypes, Model } from 'sequelize';

import { sequelize } from '../config/db.js';
import type { ISession } from '../interfaces/session.interface.js';

import User from './user.model.js';

type SessionCreationAttributes = Optional<ISession, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt'>;

class Session extends Model<ISession, SessionCreationAttributes> implements ISession {
  public id!: string;
  public token!: string;
  public expiresAt!: Date;
  public userId!: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
  public readonly deletedAt!: Date | null;
}

Session.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    token: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    expiresAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id',
      },
      onDelete: 'CASCADE',
    },
  },
  {
    sequelize,
    tableName: 'sessions',
    modelName: 'Session',
    timestamps: true,
    paranoid: true,
    indexes: [
      {
        fields: ['token'],
        unique: true,
      },
    ],
  },
);

Session.belongsTo(User, {
  foreignKey: 'userId',
  as: 'user',
});

User.hasMany(Session, {
  foreignKey: 'userId',
  as: 'sessions',
});

export default Session;
