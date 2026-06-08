const db = require("../config/db");

const OrganizationModel = {

    create: (data, callback) => {

        const sql = `
        INSERT INTO organization_profile
        (
            institution_logo,
            institution_name,
            phone_number,
            address
        )
        VALUES (?,?,?,?)
        `;

        const values = [
            data.institution_logo,
            data.institution_name,
            data.phone_number,
            data.address
        ];

        db.query(sql, values, callback);
    },

    getAll: (callback) => {

        const sql = `SELECT * FROM organization_profile`;

        db.query(sql, callback);
    },

    getById: (id, callback) => {

        const sql = `
        SELECT * FROM organization_profile
        WHERE id = ?
        `;

        db.query(sql, [id], callback);
    },

    updateById: (id, data, callback) => {

        const sql = `
        UPDATE organization_profile
        SET
            institution_logo = ?,
            institution_name = ?,
            phone_number = ?,
            address = ?
        WHERE id = ?
        `;

        const values = [
            data.institution_logo,
            data.institution_name,
            data.phone_number,
            data.address,
            id
        ];

        db.query(sql, values, callback);
    },

    deleteById: (id, callback) => {

        const sql = `
        DELETE FROM organization_profile
        WHERE id = ?
        `;

        db.query(sql, [id], callback);
    }
};

module.exports = OrganizationModel;