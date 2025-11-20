import React, { useState } from "react";

function Counter(props) {

  const [count , setCount] = useState(props.startValue);
   const increment = () => setCount(count + 1);
   const decrement = () => setCount(count - 1);


    return <div>
Count: {count}
<button type="button" onClick={increment}>+</button>
<button type="button" onClick={decrement}>-</button>
</div>
}
export default Counter;