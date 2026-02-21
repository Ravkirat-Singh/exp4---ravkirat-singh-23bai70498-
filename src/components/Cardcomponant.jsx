export default function CardComponent({ title, description }) {
  return (
    <div className="card">
      <div
        style={{
          fontSize: "30px",
          marginBottom: "10px",
          color: "#00ffd5",
        }}
      >
        ⚡
      </div>

      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}