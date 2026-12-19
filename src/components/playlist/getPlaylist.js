import axios from "axios";
import { api } from "../utils/axios.js";
import { BASE_URI, GET_PLAYLIST_URI, MIDDLE_URI } from "../Constanst.js";
import { useState } from "react";
async function getPlaylist(playlistId) {
    try {
        // const response = await axios.post(
        //   "http://localhost:8000/techedu/v1/admin/p/get/playlist/",
        //   { playlistId },
        // http://localhost:8000/techedu/v1/p/get/playlist/6aae45e5043becc66f60730e
        // );
        // console.log(playlistId);
        // console.log(get_playlist_uri);
        const get_playlist_uri = `${GET_PLAYLIST_URI}/${playlistId}`;

        const response = await axios.get(get_playlist_uri, {
            withCredentials: true,
        });
        // console.log(response);
        return response.data;
    } catch (error) {
        console.error(
            "Error occured during getting playlist::",
            error.response.data,
        );
        throw error.response;
    }
}
export { getPlaylist };

// const CreatePost = () => {
//     const [response, setResponse] = useState(null);
//     const handlePost = () => {
//         const newPost = { title: "Test Title", body: "Test Body" };

//         axios
//             .post("https://jsonplaceholder.typicode.com/posts", newPost)
//             .then((res) => setResponse(res.data))
//             .catch((err) => console.error(err.response.data));
//     };

//     return (
//         <div>
//             <button onClick={handlePost}>Send POST Request</button>
//             {response && <pre>{JSON.stringify(response, null, 2)}</pre>}
//         </div>
//     );
// };

// export default CreatePost;
