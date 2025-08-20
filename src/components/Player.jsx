import { useState } from "react";

export default function Player({ name, symbol, active }) {
  let [playerName, setplayerName] = useState(name);
  let [isEditing, setisEditing] = useState(false);
  function clickHandler() {
    // setisEditing(!isEditing); schdule a state update to true .. not imediately change it ...
    setisEditing((editing) => !editing); // this gives the latest value of isediting ... not like before
  }
  function changeHandler(event) {
    console.log(event);
    setplayerName(event.target.value);
  }
  let EditplayerName = <span className="player-name"> {playerName}</span>;
  let btnCaption = "Edit";
  if (isEditing == true) {
    EditplayerName = (
      <input type="text" required value={playerName} onChange={changeHandler} />
    ); // we assign value to name ..
    btnCaption = "Save";
  }
  return (
    <li className={active ? "active" : undefined}>
      <span className="player">
        {EditplayerName}
        <span className="player-symbol">{symbol}</span>
      </span>
      <button onClick={clickHandler}>{btnCaption}</button>
    </li>
  );
}
