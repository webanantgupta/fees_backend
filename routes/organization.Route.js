const express = require("express");

const multer = require("multer");

const path = require("path");

const {
    createOrganization,
    getAllOrganizations,
    getOrganizationById,
    updateOrganization,
    deleteOrganization
} = require("../controller/organization.Controller");

const router = express.Router();


// STORAGE
const storage = multer.diskStorage({

    destination: (req, file, cb) => {

        cb(null, "uploads/");
    },

    filename: (req, file, cb) => {

        cb(
            null,
            Date.now() +
            path.extname(file.originalname)
        );
    }
});


// FILE FILTER
const fileFilter = (req, file, cb) => {

    const allowedTypes =
        /jpg|jpeg|png|webp/;

    const extname = allowedTypes.test(
        path.extname(file.originalname)
            .toLowerCase()
    );

    const mimetype = allowedTypes.test(
        file.mimetype
    );

    if (extname && mimetype) {
        return cb(null, true);
    }

    cb("Only Images Allowed");
};


// UPLOAD
const upload = multer({
    storage,
    fileFilter
});


// ROUTES
router.post(
    "/create-organization",
    upload.single("institution_logo"),
    createOrganization
);

router.get(
    "/getall-organization",
    getAllOrganizations
);

router.get(
    "/getbyid-organization/:id",
    getOrganizationById
);

router.patch(
    "/updatebyid-organization/:id",
    upload.single("institution_logo"),
    updateOrganization
);

router.delete(
    "/deletebyid-organization/:id",
    deleteOrganization
);

module.exports = router;