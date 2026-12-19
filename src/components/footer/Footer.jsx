import React from "react";
import { NavLink, Link } from "react-router";
// import { Container } from './styles';
import { MyPlayer } from "../player/MyPlayer.jsx";

function Footer() {
    return (
        <>
            <div
                className="bg-gray-800 text-white p-4 flex justify-between
                items-center w-full"
            >
                Hii, This is Footer...😊
                <Link to={"/plans"}>Premium</Link>
            </div>
        </>
    );
}

export default Footer;
