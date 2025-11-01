import React from "react";
import NewsCard from "../components/Newscard";

// Sample articles
const sampleArticles = [
  {
    title: "Football Championship Highlights",
    description:
      "Catch all the amazing goals and plays from last night's Champions League match.",
    url: "https://www.uefa.com/uefachampionsleague/",
    urlToImage:
      "https://tse4.mm.bing.net/th/id/OIP.ainGWZPKN149av5aqXzB6AHaEo?rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    title: "NBA Top Plays",
    description: "Top slam dunks and assists from the NBA this week.",
    url: "https://www.nba.com/",
    urlToImage:
      "https://th.bing.com/th/id/R.83b3549b8485b902ba959146e3ad114e?rik=y4vUmxp1GAKqhA&riu=http%3a%2f%2fgetwallpapers.com%2fwallpaper%2ffull%2ff%2f0%2f5%2f505546.jpg&ehk=xFjL%2f%2b9NcS7DPMV942Szu%2fJU423OhDBh%2bY8ZPmioJyk%3d&risl=&pid=ImgRaw&r=0",
  },
  {
    title: "Tennis Grand Slam",
    description: "Highlights from the latest Grand Slam tournament",
    url: "https://www.atptour.com/",
    urlToImage:
      "https://www.48hourslogo.com/48hourslogo_data/2015/06/01/201506012127218710.jpg",
  },
  {
    title: "World Cup Qualifiers",
    description: "Latest updates and key moments from the World Cup qualifiers.",
    url: "https://www.fifa.com/tournaments/mens/worldcup",
    urlToImage:
      "https://tse1.mm.bing.net/th/id/OIP.0sHmZKi-tTJDCF-g8kcFxQHaDt?rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    title: "UEFA Europa League Highlights",
    description: "Goals, saves, and dramatic moments from the Europa League.",
    url: "https://www.uefa.com/uefaeuropaleague/",
    urlToImage:
      "https://wallpapers.com/images/hd/europa-league-yf9yi70ys6mvfd3s.jpg",
  },
  {
    title: "ATP Tennis Highlights",
    description: "Exciting rallies and aces from top ATP players this week.",
    url: "https://www.atptour.com/en/",
    urlToImage:
      "https://tse2.mm.bing.net/th/id/OIP.zBxiIaeEIVtMirjQSr5LzwHaEK?rs=1&pid=ImgDetMain&o=7&rm=3",
  },
];

// ✅ Add official team links
const teamLinks = {
  "Manchester United": "https://www.manutd.com/",
  Arsenal: "https://www.arsenal.com/",
  "Golden State Warriors": "https://www.nba.com/warriors/",
  "LA Lakers": "https://www.nba.com/lakers/",
  "Novak Djokovic": "https://en.wikipedia.org/wiki/Novak_Djokovic",
  "Rafael Nadal": "https://en.wikipedia.org/wiki/Rafael_Nadal",
  Chelsea: "https://www.chelseafc.com/",
  Barcelona: "https://www.fcbarcelona.com/",
};

// Sample fixtures
const fixtures = [
  {
    date: "2025-10-27",
    time: "18:00",
    teams: "Manchester United vs Arsenal",
    venue: "Old Trafford",
  },
  {
    date: "2025-10-28",
    time: "20:00",
    teams: "Golden State Warriors vs LA Lakers",
    venue: "Chase Center",
  },
  {
    date: "2025-10-29",
    time: "16:00",
    teams: "Novak Djokovic vs Rafael Nadal",
    venue: "Wimbledon Court 1",
  },
  {
    date: "2025-11-25",
    time: "20:00",
    teams: "Chelsea vs Barcelona",
    venue: "Stamford Bridge",
  },
];

const Home = () => {
  const containerStyle = {
    maxWidth: "1200px",
    margin: "auto",
    padding: "1rem",
  };

  const heroStyle = {
    position: "relative",
    borderRadius: "12px",
    overflow: "hidden",
    marginBottom: "2rem",
  };

  const heroImg = {
    width: "100%",
    height: "420px",
    objectFit: "cover",
    filter: "brightness(75%)",
  };

  const overlayStyle = {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "linear-gradient(to top, rgba(0,0,0,0.7), rgba(0,0,0,0.3))",
  };

  const heroText = {
    position: "absolute",
    bottom: "40px",
    left: "50px",
    color: "#f8f8f8",
    textShadow: "0 2px 8px rgba(0,0,0,0.8)",
    maxWidth: "60%",
  };

  const heroTitle = {
    fontSize: "2.8rem",
    marginBottom: "0.5rem",
    fontWeight: "700",
  };

  const heroDesc = {
    fontSize: "1.1rem",
    color: "#e0e0e0",
    lineHeight: "1.5",
  };

  const gridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "1.5rem",
  };

  return (
    <div style={containerStyle}>
      {/* Hero Section */}
      <div style={heroStyle}>
        <img
          src="https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=1200&q=80"
          alt="Featured Match"
          style={heroImg}
        />
        <div style={overlayStyle}></div>
        <div style={heroText}>
          <h1 style={heroTitle}>Top Sports News</h1>
          <p style={heroDesc}>
            Stay ahead with breaking sports stories, thrilling highlights, and
            exclusive insights from football, basketball, tennis & more!
          </p>
        </div>
      </div>

      {/* News Grid */}
      <div style={gridStyle}>
        {sampleArticles.map((article, index) => (
          <NewsCard key={index} article={article} />
        ))}
      </div>

      {/* Fixtures Section */}
      <div style={{ marginTop: "3rem" }}>
        <h2 style={{ fontSize: "2rem", marginBottom: "1rem" }}>
          Upcoming Fixtures
        </h2>
        <div style={{ display: "grid", gap: "1rem" }}>
          {fixtures.map((fixture, index) => {
            const [teamA, teamB] = fixture.teams.split(" vs ");

            return (
              <div
                key={index}
                style={{
                  padding: "1rem",
                  border: "1px solid #ddd",
                  borderRadius: "8px",
                  backgroundColor: "#f9f9f9",
                }}
              >
                <p style={{ margin: "0.2rem 0", fontWeight: "600" }}>
                  {fixture.date} | {fixture.time}
                </p>

                <p style={{ margin: "0.2rem 0", fontSize: "1.1rem" }}>
                  {/* Each team clickable to its website */}
                  <a
                    href={teamLinks[teamA]}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      textDecoration: "none",
                      color: "#007bff",
                      fontWeight: "bold",
                    }}
                  >
                    {teamA}
                  </a>{" "}
                  vs{" "}
                  <a
                    href={teamLinks[teamB]}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      textDecoration: "none",
                      color: "#007bff",
                      fontWeight: "bold",
                    }}
                  >
                    {teamB}
                  </a>
                </p>

                <p style={{ margin: "0.2rem 0", color: "#555" }}>
                  {fixture.venue}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Home;
