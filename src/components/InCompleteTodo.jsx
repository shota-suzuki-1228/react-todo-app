export const InCompleteTodo = (props) => {
  const { todos, onCLickComplete, onCLickdelete } = props;
  return (
    <div className="incomplete-area">
      <p className="title">未完了のTODO</p>
      <ul>
        {todos.map((todo, index) => {
          return (
            <li>
              <div className="list-row">
                <p className="todo-item">{todo}</p>
                <button
                  onClick={() => {
                    onCLickComplete(index);
                  }}
                >
                  完了
                </button>
                <button
                  onClick={() => {
                    onCLickdelete(index);
                  }}
                >
                  削除
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
