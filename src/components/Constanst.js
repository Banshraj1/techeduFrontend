// const BASE_URI = "https://techedu-eta.vercel.app/";
const BASE_URI = "https://techedu-1.onrender.com/";
// const BASE_URI = "http://localhost:8000/";
const MIDDLE_URI = "techedu/v1";
const PREFIX_URI = BASE_URI + MIDDLE_URI;
const LOGINURI = PREFIX_URI + "/login";
const REGISTER_URI = PREFIX_URI + "/register";
const ABOUT_URI = PREFIX_URI + "/about";
const GET_CURRENT_USER = PREFIX_URI + "/get-me";
const LOGOUT_URI = PREFIX_URI + "/logout";
const GET_PLAYLIST_URI = PREFIX_URI + "/p/get/playlist";
const GET_OTP_URI = PREFIX_URI + "/getOTP";
const VERIFY_OTP_URI = PREFIX_URI + "/verifyOTP";
const VERIFIED_REGISTER_URI = PREFIX_URI + "/register";
const PAYMENT_VERIFICATION_URI = PREFIX_URI + "/paymentVerification";
const GET_RAZORPAY_KEY_URI = PREFIX_URI + "/getkey";

export {
    LOGINURI,
    PREFIX_URI,
    REGISTER_URI,
    ABOUT_URI,
    GET_CURRENT_USER,
    BASE_URI,
    MIDDLE_URI,
    GET_PLAYLIST_URI,
    LOGOUT_URI,
    VERIFY_OTP_URI,
    GET_OTP_URI,
    VERIFIED_REGISTER_URI,
    PAYMENT_VERIFICATION_URI,
    GET_RAZORPAY_KEY_URI,
};
