const Footer = () => {
  const footerStyle = {
    backgroundColor: "#0044cc",
    color: "white",
    textAlign: "center",
    padding: "2rem 1rem",
    marginTop: "2rem",
    width: "100%",
    overflowX: "hidden",
  };

  const linkStyle = {
    color: "#ffdd00",
    margin: "0 0.5rem",
    textDecoration: "none",
    fontWeight: "500",
  };

  return (
    <footer style={footerStyle}>
      <p>SportSphere — Your daily source for sports news & highlights.</p>
      <div>
        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" style={linkStyle}>
          Twitter
        </a>
        |
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style={linkStyle}>
          Instagram
        </a>
        |
        <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" style={linkStyle}>
          YouTube
        </a>
      </div>
      <p>© {new Date().getFullYear()} SportSphere. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
