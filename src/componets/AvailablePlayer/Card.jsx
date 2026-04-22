import {
  UserRound,
  Flag,
  Star,
  Zap,
  Shield,
  Target,
  Award,
  TrendingUp,
} from "lucide-react";
import dollar from "../../assets/dollar.png";
import { useState } from "react";
import { toast } from "react-toastify";

const typeConfig = {
  Batsman: {
    color: "#3b82f6",
    bg: "rgba(59,130,246,0.1)",
    accent: "#dbeafe",
    icon: "🏏",
    label: "Batsman",
  },
  Bowler: {
    color: "#ef4444",
    bg: "rgba(239,68,68,0.1)",
    accent: "#fee2e2",
    icon: "🎯",
    label: "Bowler",
  },
  "All-rounder": {
    color: "#8b5cf6",
    bg: "rgba(139,92,246,0.1)",
    accent: "#ede9fe",
    icon: "⚡",
    label: "All-Rounder",
  },
  "Wicket-keeper": {
    color: "#f59e0b",
    bg: "rgba(245,158,11,0.1)",
    accent: "#fef3c7",
    icon: "🧤",
    label: "Keeper",
  },
};

const getRatingColor = (r) => {
  if (r >= 90) return "#22c55e";
  if (r >= 85) return "#3b82f6";
  if (r >= 80) return "#f59e0b";
  return "#94a3b8";
};

const Card = ({
  player,
  setCoin,
  coin,
  selectedPlayers,
  setSelectedPlayers,
}) => {
  const [imgErr, setImgErr] = useState(false);
  const [hovered, setHovered] = useState(false);

  // Derive selection state from global array for consistency
  const isSelected = selectedPlayers.some(
    (p) => p.playerName === player.playerName
  );

  const cfg = typeConfig[player.playerType] || typeConfig["All-rounder"];
  const ratingColor = getRatingColor(player.rating);
  const ratingPct = ((player.rating - 70) / 30) * 100;

  const handleClick = () => {
    if (isSelected) {
      toast.info(`${player.playerName} is already in your squad! 🛡️`);
      return;
    }

    // Check player limit
    if (selectedPlayers.length >= 10) {
      toast.error("Squad Limit Reached! You can only select 10 players. 🚫");
      return;
    }

    const newCoin = coin - player.price;
    if (newCoin < 0) {
      toast.warn("Insufficient Balance! You need more coins. 💰");
      return;
    }

    setCoin(newCoin);
    setSelectedPlayers([...selectedPlayers, player]);
    toast.success(`🏏 ${player.playerName} added to your squad!`);
  };

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        borderRadius: "24px",
        overflow: "hidden",
        background: "white",
        boxShadow: hovered
          ? `0 20px 40px -12px ${cfg.color}33, 0 0 0 1px ${cfg.color}22`
          : "0 10px 25px -5px rgba(0,0,0,0.05), 0 0 0 1px rgba(0,0,0,0.05)",
        transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
        cursor: "default",
        position: "relative",
        transform: hovered ? "translateY(-8px)" : "translateY(0)",
      }}
    >
      {/* ── Selection Indicator Overlay ── */}
      {isSelected && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(255,255,255,0.4)",
            backdropFilter: "blur(2px)",
            zIndex: 10,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              background: "white",
              padding: "12px 24px",
              borderRadius: "999px",
              boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              transform: "scale(1.1)",
            }}
          >
            <Award size={20} color={cfg.color} fill={cfg.color} />
            <span
              style={{ fontWeight: 800, color: "#1e293b", fontSize: "14px" }}
            >
              IN SQUAD
            </span>
          </div>
        </div>
      )}

      {/* ── Hero image area ── */}
      <div
        style={{
          position: "relative",
          height: "240px",
          overflow: "hidden",
          background: "#f1f5f9",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(to bottom, transparent 40%, rgba(0,0,0,0.8) 100%)`,
            zIndex: 2,
          }}
        />

        {imgErr ? (
          <div
            style={{
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "80px",
              background: cfg.bg,
              color: cfg.color,
            }}
          >
            {cfg.icon}
          </div>
        ) : (
          <img
            src={player.playerImage}
            alt={player.playerName}
            onError={() => setImgErr(true)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "top center",
              transform: hovered ? "scale(1.1)" : "scale(1)",
              transition: "transform 0.8s ease",
            }}
          />
        )}

        {/* Player type badge */}
        <div
          style={{
            position: "absolute",
            top: 16,
            left: 16,
            zIndex: 3,
            display: "flex",
            alignItems: "center",
            gap: "6px",
            background: "rgba(255,255,255,0.9)",
            backdropFilter: "blur(4px)",
            borderRadius: "12px",
            padding: "6px 12px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          }}
        >
          <span style={{ fontSize: "14px" }}>{cfg.icon}</span>
          <span
            style={{
              fontSize: "11px",
              fontWeight: 800,
              color: cfg.color,
              letterSpacing: "0.05em",
            }}
          >
            {cfg.label.toUpperCase()}
          </span>
        </div>

        {/* Rating Corner */}
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            zIndex: 3,
            background: ratingColor,
            padding: "12px 16px",
            borderBottomLeftRadius: "24px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            boxShadow: `0 4px 15px ${ratingColor}44`,
          }}
        >
          <Star size={14} fill="#fff" color="#fff" />
          <span
            style={{
              fontSize: "16px",
              fontWeight: 900,
              color: "#fff",
              marginTop: "2px",
            }}
          >
            {player.rating}
          </span>
        </div>

        {/* Name & Country Overlay */}
        <div
          style={{
            position: "absolute",
            bottom: 20,
            left: 20,
            right: 20,
            zIndex: 3,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <Flag size={14} color="#cbd5e1" />
            <span
              style={{
                fontSize: "12px",
                color: "#cbd5e1",
                fontWeight: 600,
                letterSpacing: "0.02em",
              }}
            >
              {player.playerCountry.toUpperCase()}
            </span>
          </div>
          <h3
            style={{
              color: "#fff",
              fontWeight: 900,
              fontSize: "22px",
              margin: "4px 0 0",
              lineHeight: 1.1,
              textShadow: "0 2px 4px rgba(0,0,0,0.3)",
            }}
          >
            {player.playerName}
          </h3>
        </div>
      </div>

      {/* ── Body ── */}
      <div style={{ padding: "20px 24px 24px" }}>
        {/* Rating Progress */}
        <div style={{ marginBottom: "20px" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              marginBottom: "8px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <TrendingUp size={12} color="#64748b" />
              <span
                style={{
                  fontSize: "11px",
                  color: "#64748b",
                  fontWeight: 700,
                  letterSpacing: "0.05em",
                }}
              >
                SKILL INDEX
              </span>
            </div>
            <span
              style={{ fontSize: "12px", fontWeight: 800, color: ratingColor }}
            >
              {player.rating}%
            </span>
          </div>
          <div
            style={{
              height: "8px",
              borderRadius: "4px",
              background: "#f1f5f9",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${ratingPct}%`,
                borderRadius: "4px",
                background: `linear-gradient(90deg, ${ratingColor}aa, ${ratingColor})`,
                transition: "width 1s cubic-bezier(0.4, 0, 0.2, 1)",
              }}
            />
          </div>
        </div>

        {/* Stats Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "12px",
            marginBottom: "24px",
          }}
        >
          <div
            style={{
              background: "rgba(59,130,246,0.05)",
              borderRadius: "16px",
              padding: "12px",
              border: "1px solid rgba(59,130,246,0.1)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                marginBottom: "4px",
              }}
            >
              <Target size={12} color="#3b82f6" />
              <span
                style={{ fontSize: "10px", color: "#3b82f6", fontWeight: 800 }}
              >
                BATTING
              </span>
            </div>
            <p
              style={{
                fontSize: "12px",
                color: "#1e293b",
                fontWeight: 700,
                margin: 0,
              }}
            >
              {player.battingStyle}
            </p>
          </div>

          <div
            style={{
              background: "rgba(239,68,68,0.05)",
              borderRadius: "16px",
              padding: "12px",
              border: "1px solid rgba(239,68,68,0.1)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                marginBottom: "4px",
              }}
            >
              <Zap size={12} color="#ef4444" />
              <span
                style={{ fontSize: "10px", color: "#ef4444", fontWeight: 800 }}
              >
                BOWLING
              </span>
            </div>
            <p
              style={{
                fontSize: "12px",
                color: "#1e293b",
                fontWeight: 700,
                margin: 0,
              }}
            >
              {player.bowlingStyle === "None" ? "—" : player.bowlingStyle}
            </p>
          </div>
        </div>

        {/* Footer: Price & CTA */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingTop: "20px",
            borderTop: "1px solid #f1f5f9",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "12px",
                background: "linear-gradient(135deg,#fef3c7,#fde68a)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 4px 12px rgba(245,158,11,0.2)",
              }}
            >
              <img src={dollar} alt="coin" style={{ width: "22px" }} />
            </div>
            <div>
              <p
                style={{
                  margin: 0,
                  fontSize: "10px",
                  color: "#94a3b8",
                  fontWeight: 700,
                  letterSpacing: "0.05em",
                }}
              >
                BASE PRICE
              </p>
              <p
                style={{
                  margin: 0,
                  fontSize: "18px",
                  fontWeight: 900,
                  color: "#1e293b",
                }}
              >
                {player.price}M
              </p>
            </div>
          </div>

          <button
            onClick={handleClick}
            disabled={isSelected}
            style={{
              padding: "12px 20px",
              borderRadius: "16px",
              border: "none",
              cursor: isSelected ? "not-allowed" : "pointer",
              fontWeight: 800,
              fontSize: "14px",
              transition: "all 0.3s ease",
              background: isSelected
                ? "#f1f5f9"
                : hovered
                ? `linear-gradient(135deg, ${cfg.color}, #1e293b)`
                : "#1e293b",
              color: isSelected ? "#cbd5e1" : "#fff",
              boxShadow: isSelected
                ? "none"
                : hovered
                ? `0 12px 24px -8px ${cfg.color}66`
                : "0 4px 12px rgba(0,0,0,0.1)",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              transform: hovered && !isSelected ? "scale(1.05)" : "scale(1)",
            }}
          >
            {isSelected ? (
              <Shield size={16} />
            ) : (
              <Shield size={16} color={cfg.color} />
            )}
            {isSelected ? "Selected" : "Choose"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Card;
