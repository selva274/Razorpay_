import express from 'express';
import { getKey, paymentVerification, processPayments } from '../controllers/productController.js';
const router=express.Router();


router.route("/payment/process").post(processPayments)
router.route('/payment/process').get((req,res)=>{
    res.send("Hi")
})
router.route('/getkey').get(getKey)
router.route('/paymentVerification').post(paymentVerification)
export default router