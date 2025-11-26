import React, { useCallback, useEffect, useMemo, useState } from "react";

const Test = () => {
  const calculateSum = () => {
    console.log("function is rendering");
    for (let index = 0; index < 1000000000000000000; index++) {
      return 200;
    }
  };

  // useEffect(() => {
  //   calculateSum()
  // },[])
  function handleCallback() {
  return 1;
}

const memoizedCallback = useMemo(()=>handleCallback(), [a, b]);


  

  const sum = useCallback(()=>calculateSum,[]);

  const [text, setText] = useState("");

  return (
    <div>
      {sum}
      <input
        type="text"
        name="sdf"
        id="dsfds"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
    </div>
  );
};

export default Test;
