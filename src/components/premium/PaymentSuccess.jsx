import React from "react";
import { useLocation } from "react-router";

function PaymentSuccess({ amount = "₹1,499.00" }) {
    const query = new URLSearchParams(useLocation().search);
    const reference = query.get("reference");

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
            <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-8 text-center border border-gray-100">
                {/* Success Icon */}
                <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-green-100 mb-6">
                    <svg
                        className="h-10 w-10 text-green-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2.5"
                            d="M5 13l4 4L19 7"
                        />
                    </svg>
                </div>

                {/* Heading & Message */}
                <h1 className="text-2xl font-bold text-gray-800 mb-2">
                    Payment Successful!
                </h1>
                <p className="text-gray-500 text-sm mb-6">
                    Thank you for your payment. Your transaction has been
                    completed securely.
                </p>

                {/* Payment Details Box */}
                <div className="bg-gray-50 rounded-xl p-4 mb-6 text-left space-y-3 border border-gray-100">
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Amount Paid</span>
                        <span className="font-semibold text-gray-800">
                            {amount}
                        </span>
                    </div>
                    {reference && (
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-500">Reference ID</span>
                            <span className="font-mono text-gray-800">
                                {reference}
                            </span>
                        </div>
                    )}
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Status</span>
                        <span className="font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded-full text-xs">
                            Completed
                        </span>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-3">
                    <button
                        onClick={() => (window.location.href = "/")}
                        className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-4 rounded-xl transition duration-200 cursor-pointer"
                    >
                        Back to Home
                    </button>
                    <button
                        onClick={() => window.print()}
                        className="w-full bg-white hover:bg-gray-50 text-gray-700 font-medium py-3 px-4 rounded-xl border border-gray-200 transition duration-200 cursor-pointer"
                    >
                        Download Receipt
                    </button>
                </div>
            </div>
        </div>
    );
}

export default PaymentSuccess;
