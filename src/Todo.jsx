import { useState } from 'react';
import './index.css';
import { InputTodo } from './components/InputTodo';
import { InCompleteTodo } from './components/InCompleteTodo';

export const App = () => {
  const [inputText, setInputText] = useState('');
  const [inCompleteTodo, setInCompleteTodo] = useState(['TODO1', 'TODO2']);
  const [completeTodo, setCompleteTodo] = useState(['TODO1', 'TODO2']);
  const addInoutText = (event) => {
    return setInputText(event.target.value);
  };

  const onClickAdd = () => {
    if (inputText === '') return;
    const newInCompleteTodo = [...inCompleteTodo, inputText];
    setInCompleteTodo(newInCompleteTodo);
    setInputText('');
  };

  const onCLickComplete = (index) => {
    const newIncompleteTodo = [...inCompleteTodo];
    newIncompleteTodo.splice(index, 1);
    const newCompleteTodo = [...completeTodo, inCompleteTodo[index]];
    setInCompleteTodo(newIncompleteTodo);
    setCompleteTodo(newCompleteTodo);
  };

  const onCLickdelete = (index) => {
    const newIncompleteTodo = [...inCompleteTodo];
    newIncompleteTodo.splice(index, 1);
    setInCompleteTodo(newIncompleteTodo);
  };

  const onClickRemove = (index) => {
    const newIncompleteTodo = [...inCompleteTodo, completeTodo[index]];
    const newCompleteTodo = [...completeTodo];
    newCompleteTodo.splice(index, 1);
    setInCompleteTodo(newIncompleteTodo);
    setCompleteTodo(newCompleteTodo);
  };
  return (
    <div>
      <InputTodo
        onChange={addInoutText}
        text={inputText}
        onClick={onClickAdd}
      />
      <InCompleteTodo
        todos={inCompleteTodo}
        onCLickComplete={onCLickComplete}
        onCLickdelete={onCLickdelete}
      />
      <div className="complete-area">
        <p className="title">完了したTODO</p>
        <ul>
          {completeTodo.map((todo, index) => {
            return (
              <li>
                <div className="list-row">
                  <p className="todo-item">{todo}</p>
                  <button
                    onClick={() => {
                      onClickRemove(index);
                    }}
                  >
                    戻す
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};
