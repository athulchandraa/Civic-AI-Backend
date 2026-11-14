const express=require('express')
const userController=require('../controller/userController')
const authMiddleware=require('../middleWares/authenticationMissleware')
const complaintController=require('../controller/complaintController')
const uploadMiddleware=require('../middleWares/multerMiddleware')
const adminController=require('../controller/adminController')

const route=new express.Router()
//Registration 
route.post('/register',userController.registrationController)

//Validating OTP
route.post('/validate-otp',userController.validateOTPController)

//Login user
route.post('/login',userController.userLoginController)

//Officer Data
route.get('/get-officer-data',userController.officersController)


// --------------Authorized User Only--------------------

//Get Office details from GEMINI API
route.post('/get-office-data',authMiddleware,userController.searchDepartmentAddressController)

//RTI Request
route.post('/rti-request',authMiddleware,userController.rtiRequestController)

//Update User
route.put('/update-user/:id',authMiddleware,userController.editUserController)

//Get schemes From AI
route.post('/find-scheme',authMiddleware,userController.findSchemesController)

//Upload Complaint
route.post('/register-complaint',authMiddleware,uploadMiddleware.array("attachments",5),complaintController.registerComplaint)

//Get complaint List
route.post('/complaint-list',authMiddleware,userController.complaintHistoryController)


//--------------------------------------FOR ADMIN----------------------------------------------

//Get all Complaints
route.get('/get-complaints',authMiddleware,adminController.getallComplaintsController)

//Update Complaints
route.put('/update-complaints/:id',authMiddleware,complaintController.updateComplaintController)

//Get all RTI
route.get('/get-RTI',authMiddleware,adminController.getRTIdataController)


module.exports=route