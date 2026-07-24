const express = require("express");
const multer = require("multer");

const router = express.Router();

const upload = multer({ dest: "uploads/" });

router.post("/", upload.array("files",2), (req,res)=>{

    res.json({
        message:"Files uploaded"
    });

});

module.exports = router;