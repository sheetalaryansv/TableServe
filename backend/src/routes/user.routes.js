import { Router } from "express";
import { 
    registerUser,
    loginUser,
    kycUser,
    updateSubmittedKYC,
    fetchData,
    addmenuItem,
    editmenuItem,
    getRestaurantId,
    getRestaurantByUsername,
    getRestaurantByOwnerId,
    getMenuItemsByRestaurantId,
    toggleAvailable,
    orders,
    payments,
    addOrder,
    fetchOrder,
    updateOrderStatus, 
} from "../controllers/user.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import {upload} from "../middlewares/multer.middleware.js"


const router = Router()

router.route("/register").post(registerUser)
router.route("/login").post(loginUser)
router.route("/kyc").post(authMiddleware, kycUser);
router.route("/updateSubmittedKYC").post(updateSubmittedKYC);
router.route("/fetchData").get(fetchData);
router.post("/additem", upload.single("image"), addmenuItem);
router.route("/edititem").get(editmenuItem)
router.route("/restaurantId").get(getRestaurantId)
router.route("/getRestaurantByUsername").get(getRestaurantByUsername);
router.route("/getRestaurantByOwnerId").get(getRestaurantByOwnerId);
router.route("/getMenuItemsByRestaurantId").get(getMenuItemsByRestaurantId);
router.route("/toggleAvailable").get(toggleAvailable)
router.route("/orders").post(orders)
router.route("/payments").get(payments)
router.route("/addOrder").post(addOrder)
router.route("/fetchOrder").get(fetchOrder)
router.route("/updateOrderStatus").get(updateOrderStatus)

export default router