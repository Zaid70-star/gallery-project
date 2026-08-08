import React, { useState } from "react";
import { useEffect } from "react";
import axios from "axios";
import Card from "./components/Card";

function App() {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  const getdata = async () => {
    setLoading(true);

    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${page}&limit=10`
    );

    setData(response.data);
    setLoading(false);
  };

  useEffect(() => {
    getdata();
  }, [page]);

  let printdata = (
    <div className="h-[80vh] flex items-center justify-center">
      <h3 className="text-3xl font-bold text-purple-400 animate-pulse">
        Loading...
      </h3>
    </div>
  );

  if (!loading && data.length > 0) {
    printdata = data.map((item) => {
      return (
       <Card item={item} />
      );
    });
  }

  return (
    <div className="bg-black overflow-auto p-4 h-screen text-white">

      <div className="flex flex-wrap">
        {printdata}
      </div>

      <div className="flex justify-center mt-4 gap-8">
        <button
          onClick={() => {
            if (page > 1) {
              setPage(page - 1);
            }
          }}
          className="bg-yellow-500 text-black px-5 py-2 cursor-pointer active:scale-95 rounded mx-2"
        >
          Prev
        </button>
           <h4 className="text-xl font-bold">Page {page}</h4>
        <button
          onClick={() => {
            setPage(page + 1);
          }}
          className="bg-yellow-500 text-black px-5 py-2 cursor-pointer active:scale-95 rounded mx-2"
        >
          Next
        </button>
      </div>

    </div>
  );
}

export default App;