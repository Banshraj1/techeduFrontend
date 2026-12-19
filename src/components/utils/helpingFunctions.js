// TODO::
// ABHI YE FILE USE ME NHI HAI BUT ISKO THIK KRNA HAI

import { GET_CURRENT_USER } from "../Constanst";
import { useDispatch } from "react-redux";

const getCurrentUser = (setCurrentUser) => {
    console.log("tried");
    axios
        .get(GET_CURRENT_USER, {
            withCredentials: true,
        })
        .then((res) => {
            // console.log(res.data);
            setCurrentUser(res.data.data);
            dispatch(authLogin(res.data.data));
        })
        .catch((e) => {
            setERROR(e.response.data);
            console.error(
                "error inside getcurrent user method::",
                e.response.data.message,
            );
        });
};

// export {getCurrentUser}
