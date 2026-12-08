import { DataTypes } from "sequelize";
import { sequelize } from "../database/config.js";

export const team_member = sequelize.define('team_members', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
        allowNull: false
    },
    team_id: {
        type: DataTypes.UUID,
        references: {
            model: 'teams',
            key: 'id'
        },
        allowNull: false
    },
    user_id: {
        type: DataTypes.UUID,
        references: {
            model: 'users',
            key: 'id'
        },
        allowNull: false
    },
}, {
    timestamps: true,
    indexes: [{
        unique: true,
        fields: ['team_id', 'user_id']
    }]
});