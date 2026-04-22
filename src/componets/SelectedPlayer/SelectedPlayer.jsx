import React, { useState } from "react";
import { Trash2, Star, Flag, Target, Zap, Trophy } from "lucide-react";
import dollar from "../../assets/dollar.png";

const typeConfig = {
  Batsman:         { color: "#3b82f6", bg: "rgba(59,130,246,0.08)",  accent: "#dbeafe", icon: "🏏" },
  Bowler:          { color: "#ef4444", bg: "rgba(239,68,68,0.08)",   accent: "#fee2e2", icon: "🎯" },
  "All-rounder":   { color: "#8b5cf6", bg: "rgba(139,92,246,0.08)", accent: "#ede9fe", icon: "⚡" },
  "Wicket-keeper": { color: "#f59e0b", bg: "rgba(245,158,11,0.08)", accent: "#fef3c7", icon: "🧤" },
};

const getRatingColor = (r) => {
  if (r >= 90) return "#22c55e";
  if (r >= 85) return "#3b82f6";
  if (r >= 80) return "#f59e0b";
  return "#94a3b8";
};

const SelectedPlayerCard = ({ player, onDelete }) => {
  const [hovered, setHovered]   = useState(false);
  const [delHover, setDelHover] = useState(false);
  const [imgErr, setImgErr]     = useState(false);

  const cfg         = typeConfig[player.playerType] || typeConfig["All-rounder"];
  const ratingColor = getRatingColor(player.rating);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "0",
        borderRadius: "16px",
        overflow: "hidden",
        background: hovered
          ? `linear-gradient(135deg, ${cfg.bg} 0%, #ffffff 100%)`
          : "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
        border: `1px solid ${hovered ? cfg.color + "44" : "rgba(0,0,0,0.07)"}`,
        boxShadow: hovered
          ? `0 8px 32px ${cfg.color}22, 0 2px 8px rgba(0,0,0,0.06)`
          : "0 2px 12px rgba(0,0,0,0.06)",
        transition: "all 0.3s cubic-bezier(0.4,0,0.2,1)",
        transform: hovered ? "translateY(-2px)" : "translateY(0)",
        marginBottom: "12px",
        position: "relative",
      }}
    >
      {/* Left accent bar */}
      <div style={{
        width: "5px",
        alignSelf: "stretch",
        background: `linear-gradient(to bottom, ${cfg.color}, ${cfg.color}88)`,
        flexShrink: 0,
      }} />

      {/* Player thumbnail */}
      <div style={{
        width: "80px",
        height: "80px",
        flexShrink: 0,
        overflow: "hidden",
        margin: "12px 14px 12px 12px",
        borderRadius: "12px",
        background: cfg.bg,
        border: `2px solid ${cfg.color}33`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "32px",
      }}>
        {imgErr ? cfg.icon : (
          <img
            src={player.playerImage}
            alt={player.playerName}
            onError={() => setImgErr(true)}
            style={{
              width: "100%", height: "100%",
              objectFit: "cover", objectPosition: "top center",
            }}
          />
        )}
      </div>

      {/* Main info */}
      <div style={{ flex: 1, padding: "12px 0", minWidth: 0 }}>
        {/* Name + type */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
          <h3 style={{
            margin: 0, fontSize: "16px", fontWeight: 800,
            color: "#0f172a", letterSpacing: "0.01em",
            whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
          }}>
            {player.playerName}
          </h3>
          <span style={{
            fontSize: "10px", fontWeight: 700, color: cfg.color,
            background: cfg.bg, border: `1px solid ${cfg.color}33`,
            padding: "2px 8px", borderRadius: "999px", letterSpacing: "0.05em",
            flexShrink: 0,
          }}>
            {cfg.icon} {player.playerType.toUpperCase()}
          </span>
        </div>

        {/* Country + rating */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginTop: "5px", flexWrap: "wrap" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
            <Flag size={11} color="#64748b" />
            <span style={{ fontSize: "12px", color: "#64748b", fontWeight: 500 }}>
              {player.playerCountry}
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
            <Star size={11} color={ratingColor} fill={ratingColor} />
            <span style={{ fontSize: "12px", fontWeight: 700, color: ratingColor }}>
              {player.rating}
            </span>
          </div>
        </div>

        {/* Batting / Bowling chips */}
        <div style={{ display: "flex", gap: "6px", marginTop: "7px", flexWrap: "wrap" }}>
          <div style={{
            display: "flex", alignItems: "center", gap: "3px",
            background: "rgba(59,130,246,0.07)", border: "1px solid rgba(59,130,246,0.15)",
            borderRadius: "6px", padding: "2px 7px",
          }}>
            <Target size={9} color="#3b82f6" />
            <span style={{ fontSize: "10px", color: "#3b82f6", fontWeight: 600 }}>
              {player.battingStyle}
            </span>
          </div>
          {player.bowlingStyle !== "None" && (
            <div style={{
              display: "flex", alignItems: "center", gap: "3px",
              background: "rgba(239,68,68,0.07)", border: "1px solid rgba(239,68,68,0.15)",
              borderRadius: "6px", padding: "2px 7px",
            }}>
              <Zap size={9} color="#ef4444" />
              <span style={{ fontSize: "10px", color: "#ef4444", fontWeight: 600 }}>
                {player.bowlingStyle}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Price */}
      <div style={{
        display: "flex", flexDirection: "column", alignItems: "center",
        padding: "0 16px", flexShrink: 0, gap: "3px",
      }}>
        <div style={{
          width: "34px", height: "34px", borderRadius: "50%",
          background: "linear-gradient(135deg,#fef3c7,#fde68a)",
          boxShadow: "0 2px 8px rgba(245,158,11,0.3)",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <img src={dollar} alt="coin" style={{ width: "18px", height: "18px" }} />
        </div>
        <span style={{ fontSize: "14px", fontWeight: 800, color: "#0f172a" }}>
          {player.price}M
        </span>
        <span style={{ fontSize: "9px", color: "#94a3b8", fontWeight: 600, letterSpacing: "0.04em" }}>
          PRICE
        </span>
      </div>

      {/* Delete button */}
      <div style={{ padding: "0 14px 0 0", flexShrink: 0 }}>
        <button
          onClick={() => onDelete(player)}
          onMouseEnter={() => setDelHover(true)}
          onMouseLeave={() => setDelHover(false)}
          style={{
            width: "38px", height: "38px",
            borderRadius: "10px", border: "none", cursor: "pointer",
            background: delHover
              ? "linear-gradient(135deg,#ef4444,#dc2626)"
              : "rgba(239,68,68,0.08)",
            color: delHover ? "#fff" : "#ef4444",
            display: "flex", alignItems: "center", justifyContent: "center",
            transition: "all 0.2s ease",
            boxShadow: delHover ? "0 4px 12px rgba(239,68,68,0.4)" : "none",
            transform: delHover ? "scale(1.08)" : "scale(1)",
          }}
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
};

const SelectedPlayer = ({ selectedPlayers, setSelectedPlayers, coin, setCoin }) => {
  const handleDelete = (player) => {
    setSelectedPlayers(selectedPlayers.filter(p => p.playerName !== player.playerName));
    setCoin(coin + player.price);
  };

  const totalCost = selectedPlayers.reduce((sum, p) => sum + p.price, 0);

  return (
    <div>
      {selectedPlayers.length === 0 ? (
        /* ── Empty state ── */
        <div style={{
          minHeight: "400px", display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center", gap: "16px",
        }}>
          <div style={{
            width: "100px", height: "100px", borderRadius: "50%",
            background: "linear-gradient(135deg,#ede9fe,#dbeafe)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "48px", boxShadow: "0 8px 32px rgba(139,92,246,0.15)",
          }}>
            🏏
          </div>
          <h2 style={{ margin: 0, fontSize: "22px", fontWeight: 800, color: "#0f172a" }}>
            Your Squad is Empty
          </h2>
          <p style={{ margin: 0, color: "#64748b", fontSize: "14px", textAlign: "center", maxWidth: "300px" }}>
            Go to <strong>Available Players</strong> and pick your dream team!
          </p>
        </div>
      ) : (
        <>
          {/* Summary bar */}
          <div style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "12px 18px", borderRadius: "14px", marginBottom: "16px",
            background: "linear-gradient(135deg,#ede9fe 0%,#dbeafe 100%)",
            border: "1px solid rgba(139,92,246,0.2)",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <Trophy size={18} color="#7c3aed" />
              <span style={{ fontWeight: 700, color: "#4c1d95", fontSize: "14px" }}>
                {selectedPlayers.length} Player{selectedPlayers.length > 1 ? "s" : ""} Selected
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <img src={dollar} alt="coin" style={{ width: "16px", height: "16px" }} />
              <span style={{ fontWeight: 800, color: "#4c1d95", fontSize: "15px" }}>
                {totalCost.toFixed(1)}M Spent
              </span>
            </div>
          </div>

          {/* Cards */}
          {selectedPlayers.map((player, index) => (
            <SelectedPlayerCard key={index} player={player} onDelete={handleDelete} />
          ))}
        </>
      )}
    </div>
  );
};

export default SelectedPlayer;

