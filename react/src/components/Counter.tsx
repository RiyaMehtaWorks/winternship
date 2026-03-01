// import { useCount } from "../context/useCount";
import { useCountStore } from "../store/countStore";

const Counter = () => {
  //   const { count, increment } = useCount();
  //   const [count, setCount]

  const count = useCountStore((state) => state.count);
  const increment = useCountStore((state) => state.increment);

  return (
    <div>
      <h2>{count}</h2>
      <button onClick={increment}>Increment</button>
    </div>
  );
};

export default Counter;
