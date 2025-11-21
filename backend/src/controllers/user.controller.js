import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { User } from "../models/user.model.js";
import { ApiResponce } from "../utils/ApiResponce.js";
import { Restaurant } from "../models/restaurant.model.js";
import { Menu } from "../models/menu.model.js";
import { Order } from "../models/order.model.js";
import qrcode from 'qrcode';
import { uploadOnCloudinary } from "../utils/cloudinary.js";
import RazorPay from 'razorpay'



//generat AccessandRefreshToken
const generateAccessAndRefreshToken = async (userId) => {
  try {
    const user = await User.findById(userId);
    const accessToken = await user.generateAccessToken();
    const refreshToken = await user.generateRefreshToken();

    user.refreshToken = refreshToken;
    await user.save({ validateBefoureSave: false });

    return { accessToken, refreshToken };
  } catch (error) {
    throw new ApiError(
      500,
      "something went wrong while genrating refresh and acess token"
    );
  }
};

//conver text to title case
function toTextualCase(str) {
  return str
    .toLowerCase()
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

// User Register controller
const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  //check all field are send by user if not raised error
  if (
    [name, email, password].some(
      (field) => !field || String(field).trim() === ""
    )
  ) {
    throw new ApiError(400, "All fields are required");
  }

  const existedUser = await User.findOne({ email });
  if (existedUser) {
    throw new ApiError(400, "User email already existed...");
  }

  const user = await User.create({
    name: toTextualCase(name),
    email: email.toLowerCase(),
    password,
  });

  const createdUser = await User.findById(user._id).select(
    "-password -refreshToken"
  );

  if (!createdUser) {
    throw new ApiError(500, "spmething went wrong ehile registering the user");
  }

  return res
    .status(201)
    .json(new ApiResponce(200, createdUser, "User Registered Successfully"));
});

// User Login controller
const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  console.log(email, password);

  if (!email && !password) {
    throw new ApiError(400, "email and password are required");
  }

  // check this email in database
  const user = await User.findOne({ email }).select("+password");
  if (!user) {
    throw new ApiError(404, "User with this email was not found");
  }

  // check password
  const isPasswordValid = await user.comparePassword(password);
  // console.log(isPasswordValid);
  if (!isPasswordValid) {
    throw new ApiError(401, "invalid Password");
  }

  // get accessand refresh token
  const { accessToken, refreshToken } = await generateAccessAndRefreshToken(user._id);
  console.log(accessToken, refreshToken);


  const loggedInUser = await User.findById(user._id).select(
    "-password -refreshToken"
  );

  const options = {
    httpOnly: true,
    secure: true,
  };

  return res
    .status(200)
    .cookie("accessToken", accessToken, options)
    .cookie("refreshToken", refreshToken, options)
    .json(
      new ApiResponce(
        201,
        {
          user: loggedInUser,
          accessToken,
          refreshToken,
        },
        "Logged in successfully"
      )
    );
});

// KYC submission controller
const kycUser = asyncHandler(async (req, res) => {
  const { name, address, tables, gstin, addhar, pancard, phoneNumber } = req.body;
  // console.log("userid:",req.query.userId,"name:",name,"address:",address,"table:",tables,"gst:",gstin ,"addhar:",addhar ,"pan:",pancard,"phoneno:",phoneNumber);

  if (
    [name, address, tables, gstin, addhar, pancard, phoneNumber].some(
      (field) => !field || String(field).trim() === ""
    )
  ) {
    throw new ApiError(400, "All fields are required");
  }

  // 1️⃣ Check user existence
  const existingRestaurant = await Restaurant.findOne({ owner: req.query.userId });

  if (existingRestaurant) {
    throw new ApiError(400, "KYC already submitted for this user.");
  }

  // add qr code url
  const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';

  function uniqueString() {
    return Date.now().toString(36) + Math.random().toString(36).substring(2, 8);
  }
  const uniqueValue = uniqueString();
  const tableUrl = `${frontendUrl}/order/${uniqueValue}`;
  const qrCodeDataURL = await qrcode.toDataURL(tableUrl)
  if (!qrCodeDataURL) {
    throw new ApiError(500, "QR Code generation failed");
  }

  // 3️⃣ Create restaurant entry (KYC submission)
  const restaurant = await Restaurant.create({
    owner: req.query.userId,
    name,
    address,
    tables,
    gstin,
    addhar,
    pancard,
    phoneNumber,
    QrCodeUrl: qrCodeDataURL,
    username: uniqueValue,
  });

  // 4️⃣ Respond
  return res.status(201).json({
    success: true,
    message: "KYC submitted successfully. Waiting for admin approval.",
    data: restaurant,
  });
});

// New controller to update kycSubmitted field
const updateSubmittedKYC = asyncHandler(async (req, res) => {
  const { submitted } = req.body;
  if (submitted === undefined) {
    throw new ApiError(400, "submitted field is required");
  }
  const updatedSuccessfully = await User.findByIdAndUpdate(req.query.userId, { kycSubmitted: submitted }, { new: true });
  if (!updatedSuccessfully) {
    throw new ApiError(404, "User not found");
  }
  const createdUser = await User.findById(updatedSuccessfully._id).select(
    "-password -refreshToken"
  );
  res.status(200).json(new ApiResponce(200, createdUser, "User KYC status updated successfully"));

});

// Fetch user data controller
const fetchData = asyncHandler(async (req, res) => {
  const usersId = req.query.userId;
  const fetchedUser = await User.findById(usersId).select(
    "-password -refreshToken"
  );
  res.status(200).json(new ApiResponce(200, fetchedUser, "User data fetched successfully"));
});

const getRestaurantByUsername = asyncHandler(async (req, res) => {
  const username = req.query.username;


  if (!username) {
    throw new ApiError(400, "username query parameter is required");
  }

  const restaurant = await Restaurant.findOne({ username });
  if (!restaurant) {
    throw new ApiError(404, "Restaurant not found for this owner");
  }
  res.status(200).json(new ApiResponce(200, restaurant, "Restaurant data fetched successfully"));
});

// Add menu item controller
const addmenuItem = asyncHandler(async (req, res) => {
  const { name, discription, price, category } = req.body;
  console.log(name, discription, price, category);
  if (
    [name, discription, price, category].some(
      (field) => !field || String(field).trim() === ""
    )
  ) {
    throw new ApiError(400, "All fields are required");
  }

  // Check if image file is provided
  const imageLocalPath = req.file?.path;
  if (!imageLocalPath) {
    throw new ApiError(400, "Image file is required from multer middleware")
  }
  // Upload image to Cloudinary
  const item = await uploadOnCloudinary(imageLocalPath);
  if (!item) {
    throw new ApiError(400, "Image file is required from cloudinary")
  }

  const menu = await Menu.create({
    restaurant: req.query.userId,
    name,
    discription,
    price,
    category,
    image: item.url
  });
  const createdMenu = await Menu.findById(menu._id);

  if (!createdMenu) {
    throw new ApiError(500, "spmething went wrong while adding new menu item");
  }

  return res
    .status(201)
    .json(new ApiResponce(200, createdMenu, "item added Successfully in menu"));

});

// Edit menu item controller
const editmenuItem = asyncHandler(async (req, res) => {
  const { name, discription, price, category } = req.body;
  if (
    [name, discription, price, category].some(
      (field) => !field || String(field).trim() === ""
    )
  ) {
    throw new ApiError(400, "All fields are required");
  }
  const updateditemSuccessfully = await Menu.findByIdAndUpdate(req.query.userId, { name, discription, price, category }, { new: true });
  if (!updateditemSuccessfully) {
    throw new ApiError(404, "User not found");
  }
  const createditem = await Menu.findById(updateditemSuccessfully._id).select(
    "-password -refreshToken"
  );
  res.status(200).json(new ApiResponce(200, createditem, "item updated successfully"));

});


//delete menu item controller
const deleteMenuItem = asyncHandler(async (req, res) => {
  const { itemId } = req.params;
  if (!itemId) {
    throw new ApiError(400, "itemId parameter is required");
  }
  const deletedItem = await Menu.findByIdAndDelete(itemId);
  if (!deletedItem) {
    throw new ApiError(404, "Menu item not found");
  }
  res.status(200).json(new ApiResponce(200, deletedItem, "Menu item deleted successfully"));
});

// get restaurant by owner id
const getRestaurantByOwnerId = asyncHandler(async (req, res) => {
  const ownerId = req.query.ownerId;
  if (!ownerId) {
    throw new ApiError(400, "ownerId query parameter is required");
  }
  const restaurant = await Restaurant.findOne({ owner: ownerId });
  if (!restaurant) {
    throw new ApiError(404, "Restaurant not found for this owner");
  }
  res.status(200).json(new ApiResponce(200, restaurant, "Restaurant data fetched successfully"));
});

// restaurant id
const getRestaurantId = asyncHandler(async (req, res) => {
  const RestaurantIdArray = await Restaurant.distinct('_id');
  res.status(200).json(new ApiResponce(200, RestaurantIdArray, "Restaurant Id fetched successfully"));

});

// get menu items by restaurant id
const getMenuItemsByRestaurantId = asyncHandler(async (req, res) => {
  const restaurantId = req.query.restaurantId;
  if (!restaurantId) {
    throw new ApiError(400, "restaurantId query parameter is required");
  }
  const items = await Menu.find({ restaurant: restaurantId });
  res.status(200).json(new ApiResponce(200, items, "Menu items fetched successfully"));
})

// toogle button
const toggleAvailable = asyncHandler(async (req, res) => {

  const itemToToggle = await Menu.findById(req.query.itemId);
  if (!itemToToggle) {
    return res.status(404).json(new ApiResponce(404, null, "Menu item not found"));
  }
  const updatedItem = await Menu.findByIdAndUpdate(
    req.query.itemId,
    { available: !itemToToggle.available },
    { new: true }
  );
  res.status(200).json(new ApiResponce(200, updatedItem, "Item availability updated successfully"));
});

//order using razor pay
const orders = asyncHandler(async (req, res) => {
  const razorpay = new RazorPay({
    key_id: process.env.KEY_ID,
    key_secret: process.env.KEY_SECRET
  })
  const option = {
    amount: req.body.amount,
    currency: req.body.currency,
    receipt: "receipt#1",
    payment_capture: 1
  }
  try {
    const responce = await razorpay.orders.create(option)

    res.json({
      order_id: responce.id,
      currency: responce.currency,
      amount: responce.amount
    })
  } catch (error) {
    res.status(500).send("internal server error")
  }
})

//fetching payment details
const payments = asyncHandler(async(req,res)=>{
  const paymentId = req.query.paymentId; 
  const razorpay = new RazorPay({
    key_id: process.env.KEY_ID,
    key_secret: process.env.KEY_SECRET
  })

  try{
    const payment = await razorpay.payments.fetch(paymentId)
    if(!payment){
      throw new ApiError(400, "Error at razorpay loading");
    }
    res.json({
      id:paymentId,
      status:payment.status,
      method: payment.method,
      amount: payment.amount,
      currency: payment.currency
    })
  }catch(error){
    res.status(500).json("failed to fetch")
  }
})

// store order into database
const addOrder =asyncHandler(async(req,res)=>{
  try {
    const restaurantId = req.query.restaurantId;

    if (!restaurantId) {
      return res.status(400).json({ message: "Restaurant ID is required in query" });
    }

    const {
      customerName,
      customerContact,
      table,
      items,
      specialRequest,
      paymentId,
      totalAmount,
    } = req.body;

    // ✅ Basic validation
    if (
      !customerName ||
      !customerContact ||
      !table ||
      !items ||
      !Array.isArray(items) ||
      items.length === 0 ||
      !paymentId ||
      !totalAmount
    ) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // ✅ Create new order object
    const newOrder = new Order({
      restaurant: restaurantId,
      customerName,
      customerContact,
      table,
      items,
      specialRequest,
      paymentId,
      totalAmount,
    });

    // ✅ Save order to DB
    const savedOrder = await newOrder.save();

    res.status(201).json({
      message: "Order created successfully",
      order: savedOrder,
    });
  } catch (error) {
    console.error("Error creating order:", error);
    res.status(500).json({ message: "Server error while creating order" });
  }
})

//fetch stored order from db
const fetchOrder=asyncHandler(async(req,res)=>{
  const restaurantId = req.query.restaurantId
  if(!restaurantId){
    throw new ApiError(400,"Required Restaurant ID")
  }
  const order = await Order.find({ restaurant: restaurantId });
  res.status(200).json(new ApiResponce(200, order, "Order fetched successfully"));
})

// update order status like pending ,preparing ,served,etc
const updateOrderStatus = asyncHandler(async (req, res) => {
  const { orderId, status } = req.query;

  console.log("Order ID:", orderId);
  console.log("Current Status:", status);

  // Example: determine next status
  let nextStatus;
  if (status === "pending") nextStatus = "preparing";
  else if (status === "preparing") nextStatus = "served";
  else if (status === "served") nextStatus = "completed";
  else nextStatus = status;

  // Now update the order in DB
  const updatedOrder = await Order.findByIdAndUpdate(
    orderId,
    { status: nextStatus },
    { new: true }
  );

  if (!updatedOrder) {
    res.status(404);
    throw new Error("Order not found");
  }

  res.json({
    message: `Order status updated to ${nextStatus}`,
    order: updatedOrder,
  });
});


export {
  registerUser,
  loginUser,
  kycUser,
  updateSubmittedKYC,
  fetchData,
  addmenuItem,
  editmenuItem,
  deleteMenuItem,
  getRestaurantId,
  getRestaurantByUsername,
  getRestaurantByOwnerId,
  getMenuItemsByRestaurantId,
  toggleAvailable,
  orders,
  payments,
  addOrder,
  fetchOrder,
  updateOrderStatus
};
