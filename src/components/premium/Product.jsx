import axios from "axios";
import React from "react";
import {
    PREFIX_URI,
    PAYMENT_VERIFICATION_URI,
    GET_RAZORPAY_KEY_URI,
} from "../Constanst";
import {
    login as authLogin,
} from "../../store/authSlice";
import { useSelector } from "react-redux";
// import { Container } from './styles';

function Product({ duration, price }) {
    const userDetails = useSelector((state) => state.auth.user);
    console.log("here is product lig for data of user", userDetails);
    const checkOutHandler = async (amount) => {
        // note point the amount passed in the function is in paise example if i want to create an order for 245.29 rupees then i need to pass 24529 as amount
        // console.log(amount);
        const { data: keyData } = await axios.get(`${GET_RAZORPAY_KEY_URI}`, {
            withCredentials: true,
        });
        const { key } = keyData;
        const { data: orderData } = await axios.post(
            `${PREFIX_URI}/payment/process`,
            { amount },
            { withCredentials: true },
        );
        const { order } = orderData;
        // console.log(`${PAYMENT_VERIFICATION_URI}`);

        var options = {
            key, // Enter the Key ID generated from the Dashboard
            amount, // Amount is in currency subunits.
            currency: "INR",
            name: "Tech Edu", //your business name
            description: "Test Transaction",
            image: "https://example.com/your_logo",
            order_id: order.id, // This is a sample Order ID. Pass the `id` obtained in the response of Step 1
            callback_url: `${PAYMENT_VERIFICATION_URI}`,
            prefill: {
                //We recommend using the prefill parameter to auto-fill customer's contact information especially their phone number
                name: userDetails?.username, //your customer's name
                email: userDetails?.email,
                contact: userDetails?.phone, //Provide the customer's phone number for better conversion rates
            },
            notes: {
                address: "Razorpay Corporate Office",
                notes: order.notes,
                email:userDetails?.email
            },
            theme: {
                color: "#3399cc",
            },
        };
        var rzp1 = new Razorpay(options);
        console.log(rzp1);
        rzp1.open();

        // document.getElementById("rzp-button1").onclick = function (e) {
        //     e.preventDefault();
        // };
    };

    return (
        <>
            <div>
                {/* Monthly Plan */}
                <div className="border border-slate-700 rounded-xl p-5 mb-4">
                    <h3 className="text-lg font-semibold text-white">
                        {duration}ly Plan
                    </h3>
                    <div className="text-3xl font-bold text-white mt-2">
                        ${price}
                        <span className="text-sm text-slate-400 font-normal">
                            / {duration}
                        </span>
                    </div>
                    <p className="text-slate-400 text-sm mt-2">
                        Perfect for trying out premium content.
                    </p>
                    <button
                        id="rzp-button1"
                        onClick={() => checkOutHandler(price * 100)}
                        className="w-full mt-5 rounded-lg border border-purple-500 text-purple-400 py-2 font-semibold hover:bg-purple-600 hover:text-white transition"
                    >
                        Choose {duration}ly
                    </button>
                </div>
            </div>
        </>
    );
}

export default Product;
