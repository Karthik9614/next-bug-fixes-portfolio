"use client";

import { useEffect, useState } from "react";

export default function ApiTest() {
  const [data, setData] = useState();
  // no loading, no error state

  useEffect(() => {
    // Wrong URL + no error handling
    fetch("https://jsonplaceholder.typicode.com/ppp")
      .then((res) => res.json())
      .then((result) => {
        // result will be undefined → crash
        setData(result.title);
      });
  }, []);

  return <div>{data}</div>;
}
