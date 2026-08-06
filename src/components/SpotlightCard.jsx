export default function SpotlightCard({ children, className = "", onClick }) {
  // 把鼠标在卡片里的位置写入 CSS 变量，光晕就能跟随鼠标。
  function handleMouseMove(event) {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();

    card.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`);
    card.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`);
  }

  const Element = onClick ? "button" : "article";

  return (
    <Element
      className={`spotlight-card ${className}`}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      type={onClick ? "button" : undefined}
    >
      {children}
    </Element>
  );
}
