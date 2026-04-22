import React, { useState } from "react";
import { use } from "react";
import AvailablePlayer from "../AvailablePlayer/AvailablePlayer";
import SelectedPlayer from "../SelectedPlayer/SelectedPlayer";

const Player = ({ playerPromise, setCoin, coin }) => {
  const Players = use(playerPromise);
  const [SelectedType, setSelectedType] = useState("available");
  const [selectedPlayers, setSelectedPlayers] = useState([]);

  return (
    <div className="container mx-auto my-[60px]">
      <div className="flex justify-between gap-4 items-center mb-[20px]">
        {SelectedType === "available" ? (
          <h2 className="font-bold text-3xl">Available Player</h2>
        ) : (
          <h2 className="font-bold text-3xl">
            Selected Player({selectedPlayers.length}/10)
          </h2>
        )}
        <div className="">
          <button
            onClick={() => setSelectedType("available")}
            className={`btn ${SelectedType === "available" ? "bg-[#E7FE29]" : "bg-amber-50 text-black"} rounded-r-none rounded-l-xl`}
          >
            Available
          </button>
          <button
            onClick={() => setSelectedType("selected")}
            className={`btn ${SelectedType === "selected" ? "bg-[#E7FE29]" : "bg-amber-50 text-black"} rounded-l-none rounded-r-xl`}
          >
            Selected({selectedPlayers.length})
          </button>
        </div>
      </div>
      {SelectedType === "available" ? (
        <AvailablePlayer
          Player={Players}
          setCoin={setCoin}
          coin={coin}
          selectedPlayers={selectedPlayers}
          setSelectedPlayers={setSelectedPlayers}
        ></AvailablePlayer>
      ) : (
        <SelectedPlayer
          selectedPlayers={selectedPlayers}
          setSelectedPlayers={setSelectedPlayers}
          setCoin={setCoin}
          coin={coin}
        ></SelectedPlayer>
      )}
    </div>
  );
};

export default Player;
