import React from 'react';
import './SafetyTips.css';

const tips = [
  "Do: Use privacy settings on all social accounts.",
  "Do: Report suspicious profiles immediately.",
  "Don't: Share personal info (address, phone) on public profiles.",
  "Don't: Respond to harassment or stalkers.",
];

export default function SafetyTips() {
  return (
    <div className="safety-tips">
      <h2>Digital Safety Do's & Don'ts</h2>
      <ul>
        {tips.map((tip, idx) => (
          <li key={idx} className={tip.startsWith("Do") ? "tip-do" : "tip-dont"}>
            {tip}
          </li>
        ))}
      </ul>
    </div>
  );
}
