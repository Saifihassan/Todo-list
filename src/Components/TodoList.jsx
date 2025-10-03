
import Todoitem from "./Todoitem";

function TodoList({ list, delfunc, markdone }) {
  return (
    <>
      <ul>
        {list.map((item) => (
          <Todoitem
            key={item.id}
            item={item}
            delfunction={delfunc}
            markdone={markdone}
          />
        ))}
      </ul>
    </>
  );
}

export default TodoList;
