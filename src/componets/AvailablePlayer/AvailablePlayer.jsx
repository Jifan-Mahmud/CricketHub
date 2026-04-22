import React from "react";
import Card from "./Card";

const AvailablePlayer = ({ Player,setCoin,coin,selectedPlayers,setSelectedPlayers }) => {
  return (
    <>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {
            Player.map((player,index) =>{
                return <Card key={index} player={player} setCoin={setCoin} coin={coin} selectedPlayers={selectedPlayers} setSelectedPlayers={setSelectedPlayers}></Card>
            })
        }
    </div>
    </>
  );
};

export default AvailablePlayer;
