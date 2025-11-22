import React from "react";
import CoinTap from "./CoinTap";

export default function BalanceHeader({ balance = 0, pph = 0, user = {} }) {
  return (
    <header className="balance-header">
      <div className="balance-left">
        <div className="balance-value">₹ {balance.toLocaleString()}</div>
        <div className="balance-pph">PPH: {pph.toLocaleString()}</div>
      </div>
      <div className="balance-right">
        <CoinTap />
        <div className="user-name">{user.name || "Guest"}</div>
      </div>
    </header>
  );
}

