import { FaRegUser } from "react-icons/fa6";
import { MdTitle } from "react-icons/md";
import { Link } from "react-router-dom";

function Card({ post }) {
  return (
    <>
      <li
        className="inline-block m-4 p-2 h-fit rounded-lg shadow-lg"
        key={post.id}
      >
        <Link
          className="flex flex-col justify-between w-full h-full"
          to={`${post.id}`}
        >
          <div className="flex items-center mb-3">
            <span className="mr-2 text-purple-800">
              <FaRegUser />
            </span>
            <span>{post.userId}</span>
          </div>
          <div className="flex items-center">
            <span className="mr-2 text-purple-800">
              <MdTitle />
            </span>
            <span className="w-full truncate text-gray-700">{post.title}</span>
          </div>
        </Link>
      </li>
    </>
  );
}

export default Card;
