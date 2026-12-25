import { useRef } from "react";

/**
 * The template rendered five gold stars on every card — a rating nobody gave.
 * Removed. The card now carries a factual summary of the role.
 */
const GlowCard = ({ card, index, children }) => {
  const cardRefs = useRef([]);

  // Rotate the border glow to follow the pointer. Pointer-only by nature,
  // and the CSS keeps the card legible when this never fires.
  const handleMouseMove = (index) => (e) => {
    const el = cardRefs.current[index];
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const mouseX = e.clientX - rect.left - rect.width / 2;
    const mouseY = e.clientY - rect.top - rect.height / 2;

    let angle = Math.atan2(mouseY, mouseX) * (180 / Math.PI);
    angle = (angle + 360) % 360;

    el.style.setProperty("--start", angle + 60);
  };

  return (
    <div
      ref={(el) => (cardRefs.current[index] = el)}
      onMouseMove={handleMouseMove(index)}
      className="card card-border timeline-card rounded-xl p-10 mb-5 break-inside-avoid-column"
    >
      <div className="glow" />
      <div className="mb-5">
        <p className="text-white-50 text-lg">{card.summary}</p>
      </div>
      {children}
    </div>
  );
};

export default GlowCard;
