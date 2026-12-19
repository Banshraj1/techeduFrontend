import React from "react";
import { Product } from "../index";
// import { Container } from './styles';

function Payment() {
    return (
        <>
            <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6">
                <div className="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900 p-8 shadow-2xl">
                    <div className="text-center mb-8">
                        <span className="text-sm font-semibold text-purple-400 uppercase tracking-widest">
                            Premium Membership
                        </span>
                        <h2 className="text-3xl font-bold text-white mt-3">
                            Unlock Premium Videos
                        </h2>
                        <p className="text-slate-400 mt-2">
                            Get unlimited access to exclusive content.
                        </p>
                        <Product duration="Month" price="100" />
                        <Product duration="Year" price="600" />
                    </div>
                </div>
            </div>
        </>
    );
}

export default Payment;
