import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { MdTitle } from "react-icons/md";
import { FaRegUser } from "react-icons/fa6";
import { MdOutlineSubtitles } from "react-icons/md";
import { IoMdArrowRoundBack } from "react-icons/io";

function PostDetails() {
  const [data, setData] = useState(null);
  const { id } = useParams();
  const navigate = useNavigate();
  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${id}`
      );
      const data = await res.json();
      setData(data);
    };
    fetchData();
  }, []);
  const backHandler = () => {
    navigate(-1);
  };
  return (
    <div className="container m-auto p-4 mt-20">
      {data ? (
        <div className="w-full sm:w-3/5 m-auto p-4 rounded-xl shadow-xl">
          <button
            className="mb-6 cursor-pointer p-2  hover:bg-purple-800 hover:text-white transition-all rounded-lg border-none"
            onClick={backHandler}
          >
            <IoMdArrowRoundBack />
          </button>
          <div className="flex items-center mb-3">
            <span className="mr-2 text-purple-800">
              <FaRegUser />
            </span>
            <span>{data.userId}</span>
          </div>
          <div className="flex items-center mb-3">
            <span className="mr-2 text-purple-800">
              <MdTitle />
            </span>
            <span className="w-full  text-gray-700">{data.title}</span>
          </div>
          <div className="flex items-center">
            <span className="mr-2 text-purple-800">
              <MdOutlineSubtitles />
            </span>
            <span className="w-full  text-gray-700">{data.body}</span>
          </div>
        </div>
      ) : (
        <div className="flex justify-center">
          <span className="loader"></span>
        </div>
      )}
    </div>
  );
}

export default PostDetails;
