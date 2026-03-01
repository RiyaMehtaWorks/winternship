import { useCount } from "../context/useCount";

const Counter = () => {
  const { count, increment } = useCount();

  return (
    <div>
      <h2>{count}</h2>
      <button onClick={increment}>Increment</button>
    </div>
  );
};

export default Counter;
