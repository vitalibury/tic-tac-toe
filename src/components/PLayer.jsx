import { useState } from "react";

export default function Player({name, symbol,  isActive, onNameChange}) {
    const [isEditing, setIsEditing] = useState(false);
    const [playerName, setPalyerName] = useState(name);

    function handleNameChange(event) {
        setPalyerName(event.target.value);
    }

    function handleEditClick() {
        setIsEditing(editing => !editing);

        if (isEditing) {
            onNameChange(symbol, playerName);
        }
    }

    return (
        <li className={isActive ? 'active' : undefined}>
            <span className="player">
                {isEditing ? <input type="text" value={playerName} onChange={handleNameChange} required /> : <span className="player-name">{playerName}</span>}
                
                <span className="player-symbol">{symbol}</span>
            </span>
            <button onClick={handleEditClick}>{isEditing ? 'Save' : 'Edit'}</button>
        </li>
    );
}