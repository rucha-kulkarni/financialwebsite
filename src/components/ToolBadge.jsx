export default function ToolBadge({ logo, name }) {
  return (
    <div className="tool-badge-real">
      <img src={logo} alt={name} />
      <span>{name}</span>
    </div>
  );
}
