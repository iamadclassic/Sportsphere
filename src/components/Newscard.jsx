import React from "react";

const Newscard = ({ article }) => {
  const cardStyle = {
    borderRadius: "12px",
    overflow: "hidden",
    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
    backgroundColor: "#fff",
    display: "flex",
    flexDirection: "column",
    transition: "transform 0.2s",
  };

  const imgStyle = {
    width: "100%",
    height: "180px",
    objectFit: "cover",
  };

  const contentStyle = {
    padding: "1rem",
    flex: "1",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  };

  const titleStyle = {
    fontSize: "1.2rem",
    fontWeight: "600",
    marginBottom: "0.5rem",
  };

  const descStyle = {
    fontSize: "0.95rem",
    marginBottom: "1rem",
    color: "#555",
  };

  const linkStyle = {
    textDecoration: "none",
    color: "#0044cc",
    fontWeight: "bold",
    alignSelf: "flex-start",
    transition: "color 0.2s",
  };

  return (
    <div
      style={cardStyle}
      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
    >
      <img src={article.urlToImage} alt={article.title} style={imgStyle} />
      <div style={contentStyle}>
        <h2 style={titleStyle}>{article.title}</h2>
        <p style={descStyle}>{article.description}</p>
        <a
          href={article.url}
          target="_blank"
          rel="noopener noreferrer"
          style={linkStyle}
        >
          Read More
        </a>
      </div>
    </div>
  );
};

export default Newscard;
