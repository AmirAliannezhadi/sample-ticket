import { useEffect, useState } from "react";

import Search from "../modules/Search";
import Card from "../modules/Card";

function Posts() {
  const [data, setData] = useState(null);
  const [text, setText] = useState("");
  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch("https://jsonplaceholder.typicode.com/posts");
      const data = await res.json();
      setData(data);
    };
    fetchData();
  }, []);

  const searchHandler = () => {
    const newData = data.filter((post) => {
      return post.title.includes(text);
    });
    setData(newData);
  };

  return (
    <div className="container m-auto p-4">
      <Search searchHandler={searchHandler} text={text} setText={setText} />
      {data ? (
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {data.map((post) => (
            <Card key={post.id} post={post} />
          ))}
        </ul>
      ) : (
        <div className="flex justify-center">
          <span className="loader"></span>
        </div>
      )}
    </div>
  );
}

export default Posts;
