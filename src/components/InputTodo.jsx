export const InputTodo = (props) => {
  const { onChange, text, onClick } = props;
  return (
    <div className="input-area">
      <input placeholder="TODOを入力" onChange={onChange} value={text} />
      <button onClick={onClick}>追加</button>
    </div>
  );
};
