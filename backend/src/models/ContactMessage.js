import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

export const ContactMessage = sequelize.define('ContactMessage', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING(120),
    allowNull: false
  },
  email: {
    type: DataTypes.STRING(160),
    allowNull: false,
    validate: { isEmail: true }
  },
  subject: {
    type: DataTypes.STRING(180),
    allowNull: false
  },
  service_type: {
    type: DataTypes.ENUM('software', 'music', 'both', 'other'),
    defaultValue: 'both'
  },
  message: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM('new', 'read', 'replied'),
    defaultValue: 'new'
  },
  ip_address: {
    type: DataTypes.STRING(80),
    allowNull: true
  },
  user_agent: {
    type: DataTypes.STRING(255),
    allowNull: true
  }
}, {
  tableName: 'contact_messages'
});
