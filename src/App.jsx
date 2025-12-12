import { useState } from "react";
import "./App.css";
import { closestCorners, DndContext } from "@dnd-kit/core";
import { Column } from "./components/Column";
import { arrayMove } from "@dnd-kit/sortable";
import { Input } from "./components/Input";

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "add tests to homepage" },
    { id: 2, title: "adding dnd to app" },
    { id: 3, title: "working on crud" },
  ]);

  const addTask = (title) => {
    console.log(title);
    setTasks((tasks) => [...tasks, { id: tasks.length + 1, title }]);
  };

  const getTaskPos = (id) => tasks.findIndex((task) => task.id === id);

  const handleDragEnd = (event) => {
    const { active, over } = event;

    // base case
    if (active.id === over.id) return;

    setTasks((tasks) => {
      const originalPos = getTaskPos(active.id);
      const newPos = getTaskPos(over.id);

      return arrayMove(tasks, originalPos, newPos);
    });
  };

  return (
    <>
      <div className="App">
        <h1 className="">My Tasks ✅</h1>
        <DndContext
          onDragEnd={handleDragEnd}
          collisionDetection={closestCorners}
        >
          <Input onSubmit={addTask} />
          <Column tasks={tasks} />
        </DndContext>
      </div>
    </>
  );
}

export default App;
