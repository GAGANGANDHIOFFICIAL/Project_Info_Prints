const router = require("express").Router();

const upload =
require("../middleware/uploadPdf");

const {
    uploadPdf,
    getMyPdfs
} =
require("../controllers/pdfController");

const {
    getDashboard
} =
require("../controllers/dashboardController");


// Upload PDF
router.post(
    "/upload",
    upload.single("pdf"),
    uploadPdf
);


// Existing route
router.get(
    "/my-pdfs/:userId",
    getMyPdfs
);


// New dashboard route
router.get(
    "/dashboard/:userId",
    getDashboard
);

module.exports = router;
