var express = require("express");
var router = express.Router();
var objRecipientController = require("../controllers/recipientController");
var {doValidateToken} = require("../config/validate");

router.use(doValidateToken);

router.post("/dosavedetails" , objRecipientController.dosavedetails);
router.post("/doupdatedetails", objRecipientController.doupdatedetails);
router.post("/dofetchdata", objRecipientController.doFetchDataReceip);
router.post("/picreader", objRecipientController.picReader);


module.exports = router;
