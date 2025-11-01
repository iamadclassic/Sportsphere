const highlights = [
  { id: 1, title: "Football Highlights", videoId: "xEnL5SR3DA0" },
  { id: 2, title: "NBA Top Plays", videoId: "7aJkZ8aRKoQ" },
  { id: 3, title: "Tennis Best Moments", videoId: "EoSygx9uPqA" },
];

const Highlights = () => {
  const container = {
    maxWidth: "1200px",
    margin: "auto",
    padding: "1rem",
    overflowX: "hidden", // ✅
  };

  const grid = {
    display: "grid",
    gap: "1.5rem",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
  };

  const card = {
    backgroundColor: "white",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    overflow: "hidden",
    transition: "transform 0.2s ease",
  };

  return (
    <div style={container}>
      <h2 style={{ textAlign: "center", marginBottom: "1rem" }}>Highlights</h2>
      <div style={grid}>
        {highlights.map((clip) => (
          <div key={clip.id} style={card}>
            <iframe
              src={`https://www.youtube.com/embed/${clip.videoId}`}
              title={clip.title}
              allowFullScreen
              style={{ border: "none", width: "100%", height: "250px" }}
            ></iframe>
            <div style={{ padding: "1rem" }}>
              <h2>{clip.title}</h2>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Highlights;
