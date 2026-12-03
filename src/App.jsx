import { useState } from "react";
import Input from "./Componemt/Input";
import Output from "./Componemt/Output";
import "./App.css";
import List from "./Componemt/List";

function App() {
  const [text, setText] = useState("");

  const [pokeDate, setPokeDate] = useState("");

  const [pokeLists, setPokeLists] = useState([]);

  const handleInput = async () => {
    if (text <= 1025 && text >= 1) {
      const poke = await fetch(`https://pokeapi.co/api/v2/pokemon/${text}`);
      const date = await poke.json();
      console.log(date);
      setPokeDate(date);
      setText("");
    } else {
      alert("ちゃんと入力するのじゃ");
      setText("");
      return;
    }
  };

  const handleOutput = () => {
    const lists = {
      id: pokeDate.id,
      name: pokeDate.name,
      gazo: pokeDate.sprites.front_default,
      irogazo: pokeDate.sprites.front_shiny,
    };
    const newList = [...pokeLists, lists];
    setPokeLists(newList);
    setPokeDate("");
  };

  const handleDelete = () => {};

  return (
    <>
      <Input text={text} setText={setText} handleInput={handleInput} />
      {(pokeDate !== "" && (
        <Output pokeDate={pokeDate} handleOutput={handleOutput} />
      )) || (
        <div>
          <h1>　</h1>
          <h1>　</h1>
          <h1>　</h1>
        </div>
      )}
      <p>保存リスト</p>
      {pokeLists.map((pokeList, index) => (
        <List
          key={index}
          id={pokeList.id}
          name={pokeList.name}
          gazo={pokeList.gazo}
          irogazo={pokeList.irogazo}
          handleDelete={handleDelete}
        />
      ))}
    </>
  );
}

export default App;
