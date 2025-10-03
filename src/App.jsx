import { useEffect, useState } from "react";
import TodoInput from "./Components/TodoInput";

function App() {
  const [tasklist, setTaskList] = useState(()=>{
    if(JSON.parse(localStorage.getItem("allTasks"))){
      return JSON.parse(localStorage.getItem("allTasks"))
    }
    else{
      return []
    }
  });
  const [task, setTask] = useState("");
  


useEffect(()=>{
  localStorage.setItem("allTasks",JSON.stringify(tasklist))
},[tasklist])

  function addtask() {
    if(task.trim()===""){
      alert("add a task")
      return
    }
    let obj = {
      id: Date.now(),
      task: task,
      state: false,
    };

    setTaskList([...tasklist, obj]);
    setTask("");
  }
  function deletetask(task) {
    setTaskList(tasklist.filter((i) => i.id !== task.id));
  }

  function markdone(task) {
    setTaskList(
      tasklist.map((t) => (t.id === task.id ? { ...t, state: !t.state } : t))
    );
  }
  return (
    <div
      id="list-container"
      className="h-screen w-full bg-zinc-900 flex justify-center items-center "
    >
      <TodoInput
        addtask={addtask}
        tasklist={tasklist}
        task={task}
        markdone={markdone}
        del={deletetask}
        setTask={setTask}
      />
    </div>
  );
}

export default App;
