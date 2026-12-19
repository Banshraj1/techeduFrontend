import axios from "axios";
import React from "react";
import { BASE_URI, MIDDLE_URI } from "../Constanst";
// import { Container } from './styles';

function Product({ duration, price }) {
    const checkOutHandler = async (amount) => {
        // note point the amount passed in the function is in paise example if i want to create an order for 245.29 rupees then i need to pass 24529 as amount
        // console.log(amount);
        const { data: keyData } = await axios.get(
            `${BASE_URI}${MIDDLE_URI}/getkey`,
            {
                withCredentials: true,
            },
        );
        const { key } = keyData;
        const { data: orderData } = await axios.post(
            `${BASE_URI}${MIDDLE_URI}/payment/process`,
            { amount },
            { withCredentials: true },
        );
        const { order } = orderData;
        console.log(`${BASE_URI}${MIDDLE_URI}/paymentVerification`);

        var options = {
            key, // Enter the Key ID generated from the Dashboard
            amount, // Amount is in currency subunits.
            currency: "INR",
            name: "Tech Edu", //your business name
            description: "Test Transaction",
            image: "https://example.com/your_logo",
            order_id: order.id, // This is a sample Order ID. Pass the `id` obtained in the response of Step 1
            callback_url: `${BASE_URI}${MIDDLE_URI}paymentVerification`,
            prefill: {
                // TODO :: change name and details
                //We recommend using the prefill parameter to auto-fill customer's contact information especially their phone number
                name: "Customer Name", //your customer's name
                email: "customer@gmail.com",
                contact: "1234567890", //Provide the customer's phone number for better conversion rates
            },
            notes: {
                address: "Razorpay Corporate Office",
                notes: order.notes,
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
