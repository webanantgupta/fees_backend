const OrganizationModel = require("../models/organization.Schema");


// CREATE
exports.createOrganization = (req, res) => {

    try {

        const {
            institution_name,
            phone_number,
            address
        } = req.body;

        const institution_logo = req.file
            ? req.file.filename
            : null;

        const data = {
            institution_logo,
            institution_name,
            phone_number,
            address
        };

        OrganizationModel.create(data, (err, result) => {

            if (err) {
                return res.status(500).json({
                    message: "Server Error",
                    success: false,
                    error: err.message
                });
            }

            return res.status(201).json({
                message: "Organization Created Successfully",
                success: true,
                result
            });
        });

    } catch (error) {

        return res.status(500).json({
            message: "Server Error",
            success: false,
            error: error.message
        });
    }
};


// GET ALL
exports.getAllOrganizations = (req, res) => {

    try {

        OrganizationModel.getAll((err, result) => {

            if (err) {
                return res.status(500).json({
                    message: "Server Error",
                    success: false,
                    error: err.message
                });
            }

            return res.status(200).json({
                message: "Organizations Fetched Successfully",
                success: true,
                result
            });
        });

    } catch (error) {

        return res.status(500).json({
            message: "Server Error",
            success: false,
            error: error.message
        });
    }
};


// GET BY ID
exports.getOrganizationById = (req, res) => {

    try {

        const { id } = req.params;

        OrganizationModel.getById(id, (err, result) => {

            if (err) {
                return res.status(500).json({
                    message: "Server Error",
                    success: false,
                    error: err.message
                });
            }

            if (result.length === 0) {
                return res.status(404).json({
                    message: "Data Not Found",
                    success: false
                });
            }

            return res.status(200).json({
                message: "Organization Found",
                success: true,
                result
            });
        });

    } catch (error) {

        return res.status(500).json({
            message: "Server Error",
            success: false,
            error: error.message
        });
    }
};


// UPDATE
exports.updateOrganization = (req, res) => {

    try {

        const { id } = req.params;

        const {
            institution_name,
            phone_number,
            address
        } = req.body;

        const institution_logo = req.file
            ? req.file.filename
            : req.body.old_logo;

        const data = {
            institution_logo,
            institution_name,
            phone_number,
            address
        };

        OrganizationModel.updateById(
            id,
            data,
            (err, result) => {

                if (err) {
                    return res.status(500).json({
                        message: "Server Error",
                        success: false,
                        error: err.message
                    });
                }

                return res.status(200).json({
                    message: "Organization Updated Successfully",
                    success: true,
                    result
                });
            }
        );

    } catch (error) {

        return res.status(500).json({
            message: "Server Error",
            success: false,
            error: error.message
        });
    }
};


// DELETE
exports.deleteOrganization = (req, res) => {

    try {

        const { id } = req.params;

        OrganizationModel.deleteById(
            id,
            (err, result) => {

                if (err) {
                    return res.status(500).json({
                        message: "Server Error",
                        success: false,
                        error: err.message
                    });
                }

                return res.status(200).json({
                    message: "Organization Deleted Successfully",
                    success: true,
                    result
                });
            }
        );

    } catch (error) {

        return res.status(500).json({
            message: "Server Error",
            success: false,
            error: error.message
        });
    }
};