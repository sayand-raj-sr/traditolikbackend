const express=require('express')

const userController=require('../controllers/userControllr')
const jwtMiddleware=require('../middlewares/jwtMiddleware')
const adminjwtMiddleware=require('../middlewares/Adminjwt')
const eventController=require('../controllers/eventcontroller')
const multerMiddleware=require('../middlewares/multermiddleware')
const eventhandlerjwt=require('../middlewares/Eventhandlerjwt')
const postController=require('../controllers/postcontroller')
const historycontroller=require('../controllers/Historyconterller')
const ReviewController=require('../controllers/reviewcontroller')
const customEventcontroller=require('../controllers/customEventController')
const notificationcontroller=require('../controllers/notificationcontroller')
const router=express.Router()



router.post('/api/register',userController.userRegister)

router.post('/api/addevnthandler',userController.addeventhanler)

router.post('/api/login',userController.userLogin)

router.post('/api/google-login',userController.GoogleUserLogin)
// addevent
router.post('/api/addevent',eventhandlerjwt,multerMiddleware.array('eventImages',3),eventController.addevent)
//get homeevent
router.get('/api/gethomeevent',eventController.DisplayHomeEvent)
//get allevents
router.get('/api/getallevents',jwtMiddleware,eventController.Displayallevents)
//getallllevent admin
router.get('/api/getallevents',adminjwtMiddleware,eventController.Displayallevents)
//get alll events eventhandler
router.get('/api/getallevents',eventhandlerjwt,eventController.Displayallevents)

//view event
router.get('/api/viewevent/:id',jwtMiddleware,eventController.viewEvent)
//view event for handler
router.get('/api/vieweventhandler/:id',eventhandlerjwt,eventController.viewEvent)
//updateevent
router.put('/api/editevent/:id',eventhandlerjwt,multerMiddleware.array('eventImages',3),eventController.editevent)
//////////post
//addpost
router.post('/api/addpost',jwtMiddleware,multerMiddleware.single('postimg'),postController.addpost)
//get post
router.get('/api/getallposts',jwtMiddleware,postController.getpost)
//////history
//addhistory
router.post('/api/addhistory',eventhandlerjwt,multerMiddleware.single('photo'),historycontroller.addhistory)
//update history
router.put('/api/edithistory/:id',eventhandlerjwt,multerMiddleware.single('photo'),historycontroller.edithistory)
//gel allhistory user
router.get('/api/allhistory',jwtMiddleware,historycontroller.allhistory)
//gel allhistory admin
router.get('/api/allhistoryadmin',adminjwtMiddleware,historycontroller.allhistory)
//gel allhistoryhandler
router.get('/api/allhistoryhandler',eventhandlerjwt,historycontroller.allhistory)
//view single history
router.get('/api/viewhistory/:id',jwtMiddleware,historycontroller.viewhistory)
//view single history event handler
router.get('/api/viewhistoryhandler/:id',eventhandlerjwt,historycontroller.viewhistory)
//delete history
router.delete('/api/deletehistory/:id',eventhandlerjwt,historycontroller.deletehistory)
//get allusers admin
router.get('/api/allusers',adminjwtMiddleware,userController.getallusers)
//get alleventhandler admin
router.get('/api/alleventhandler',adminjwtMiddleware,userController.getalleventhandler)
//delete event
router.delete('/api/deleteevent/:id',adminjwtMiddleware,eventController.deleteevent)
//delete event for handler
router.delete('/api/deleteeventfrhandler/:id',eventhandlerjwt,eventController.deleteevent)
//update user profile
router.put('/api/update-user',jwtMiddleware,multerMiddleware.single('profile'),userController.updatedprofile)
//get upadated user
router.get('/api/getuser',jwtMiddleware,userController.getuser)
//update eventhandler profile
router.put('/api/update-eventhandler',eventhandlerjwt,multerMiddleware.single('profile'),userController.updatedeventhandlerprofile)
//get upadated eventhandler
router.get('/api/geteventhandler',eventhandlerjwt,userController.geteventhandler)
//update admin profile
router.put('/api/update-admin',adminjwtMiddleware,multerMiddleware.single('profile'),userController.updatedadminprofile)
//get upadated admin profile
router.get('/api/getadminprofile',adminjwtMiddleware,userController.getadmin)
//get post email
router.get('/api/getpostuser',jwtMiddleware,postController.getuserpost)
//view single history
router.get('/api/viewsinglepost/:id',jwtMiddleware,postController.viewsinglepost)
//like
router.put("/api/like/:id", jwtMiddleware, postController.likePost);
//addreview
router.post('/api/addreview',jwtMiddleware,ReviewController.addreview)
//viewallreview
router.get('/api/getallreview',adminjwtMiddleware,ReviewController.viewallreview)
//viewallreview event handler
router.get('/api/viewallreview',eventhandlerjwt,ReviewController.viewallreview)
//viewhome review
router.get('/api/viewHomereview',ReviewController.viewhomereview)
//delete review
router.delete('/api/deletereview/:id',eventhandlerjwt,ReviewController.deletereview)
//delete review
router.delete('/api/deletereviewadmin/:id',adminjwtMiddleware,ReviewController.deletereview)
//payment
router.post('/api/makepayment',jwtMiddleware,eventController.bookevent)
//custompayment
router.post('/api/makecustompayment',jwtMiddleware,customEventcontroller.bookcustomeevent)
//add customize event
router.post('/api/addcutomizeevent',jwtMiddleware,customEventcontroller.createCustomEvent)
//get events
router.get('/api/viewcustomeevent',customEventcontroller.getallcustomize)
//view single customeevent event handler
router.get('/api/viewcustomehandler/:id',eventhandlerjwt,customEventcontroller.viewcustomeEvent)
//edit customeevent handler
router.put('/api/editcustomevent/:id',eventhandlerjwt,customEventcontroller.editcustomeevent)
//view  customeevent user
router.get('/api/viewcustommeventuser',jwtMiddleware,customEventcontroller.viewcustomeventuser)
//view single custome event user
router.get('/api/viewsinglecustomeuser/:id',jwtMiddleware,customEventcontroller.viewacustomEvent)

//get notifications
router.get('/api/getnotifications',notificationcontroller.getNotifications)
//delete
router.delete("/:id",notificationcontroller.deleteNotification);

module.exports=router