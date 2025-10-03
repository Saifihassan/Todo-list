
import TodoList from "./TodoList";

function TodoInput({ addtask, tasklist, task, markdone,setTask ,del}) {
  return (
    <div className="w-5/6 sm:w-96 md:w-1/2 lg:w-1/3 min-h-5/12 flex  bg-black shadow-2xl/20 shadow-cyan-400 pt-8 rounded-2xl flex-col border-4 border-cyan-600">
      <div id="input-container" className="flex gap-2 w-full sm:flex-row flex-col px-3 justify-center">
        <input
          type="text"
          
          placeholder="Enter your task.."
          className="border px-4 bg-zinc-900 text-gray-400 py-4 rounded-2xl w-full sm:w-auto flex-grow"
          value={task}
          onChange={(e) => {
            setTask(e.target.value);
          }}
           onKeyDown={(e)=>{
            if(e.key==="Enter"){
              addtask()
            }
          }}
        />

        <button
          className="w-auto p-4 text-white rounded-2xl bg-cyan-600  sm:w-auto"
          onClick={addtask}
         
        >
          AddTask
        </button>
      </div>
      <div className="list-container overflow-y-auto  flex text-white self-center mt-8">
        <TodoList list={tasklist} delfunc={del} markdone={markdone} />
      </div>
    </div>
  );
}

export default TodoInput;
