import { Card } from "./components/card";
import { Button } from "./components/button";
import './styles/app.css'
import { useState } from "react";

export default function App() {
  const [selectedCard, setSelectedCard] = useState<number>(0);
  const [data, setData] = useState<{id: number, title: string, description: string, imageUrl: string}[]>([
    {id: 1, title: "Item 1", description: "This is item 1", imageUrl: "./assets/1.png"},
    {id: 2, title: "Item 2", description: "This is item 2", imageUrl: "./assets/2.png"},
    {id: 3, title: "Item 3", description: "This is item 3", imageUrl: "./assets/3.png"},
  ]);

  function addCard() {
    const newItem = {id: data.length + 1, title: `Item ${data.length + 1}`, description: `This is item ${data.length + 1}`, imageUrl: `./assets/${data.length + 1}.png`};
    setData(prevData => [...prevData, newItem]);
  }

  function removeCard(id: number) {
    setData(prevData => prevData.filter(item => item.id !== id));
    console.log(`Removed card with id: ${id}`);
  }

  function selectCard(id: number) {
    setSelectedCard(id);
    console.log(`Selected card with id: ${id}`);
  }

  return (
    <div className="card" id="test">
      <h1>Welcome to my React App!</h1>
      <p>This is the main App component.</p>
      <form onSubmit={e => e.preventDefault()}>
        <input type="text" placeholder="Enter something..." />
        <Button text="Submit" onClick={addCard} />
    </form>
      <div className="card-container">
        {data.map(item => (
          <div key={item.id} className="card-item">
            <Button text={`Select Card ${item.id}`} onClick={() => selectCard(item.id)} />
            <Card
              title={item.title}
              description={item.description}
              id={item.id}
              imageUrl={item.imageUrl}
            />
          </div>
        ))}
      </div>
      <Button text="Remove Last Card" onClick={() => removeCard(selectedCard)} />
    </div>
  );
}