import deleteIcon from "../assets/delete.png";

function Todoitem({ item, delfunction, markdone, state }) {
  return (
    <div
      className={
        item.state
          ? "item-container h-1.5 w-full mb-5 items-center line-through text-gray-400"
          : "item-container h-1.5 w-full mb-5 items-center"
      }
    >
      <li className="flex items-center text-xl/tight">
        <input
          type="checkbox"
          checked={item.state}
          className="mr-4 mt-1"
          onClick={() => {
            markdone(item);
          }}
        />
        {item.task}
        <button
          className="ml-4 w-5 h-6 bg-no-repeat bg-center bg-contain"
          style={{ backgroundImage: `url(${deleteIcon})` }}
          onClick={() => {
            delfunction(item);
          }}
        
        />
      </li>
    </div>
  );
}

export default Todoitem;
