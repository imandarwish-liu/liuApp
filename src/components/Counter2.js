import React, { useState } from "react";

function Counter2(props) {

  const [count , setCount] = useState(props.startValue);
  
  const increment = () => {
    const updateCounter = count + 1;
    setCount(updateCounter);
    props.onChange(updateCounter);
}


    return <div>
Count: {count}
<button type="button" onClick={increment}>+</button>
</div>
}
export default Counter2;