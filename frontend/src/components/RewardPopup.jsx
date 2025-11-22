import React from "react";

export default function RewardPopup({ show, message, onClose }) {
  if (!show) return null;
  return (
    <div className="reward-popup">
      <div className="reward-content">
        <h3>Reward</h3>
        <p>{message}</p>
        <button onClick={onClose}>Okay</button>
      </div>
    </div>
  );
}

