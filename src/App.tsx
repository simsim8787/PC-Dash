function App() {
  return (
    <div
      style={{
        background: "#f4f6f8",
        minHeight: "100vh",
        padding: "20px",
        fontFamily: "Segoe UI"
      }}
    >
      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "10px",
          textAlign: "center",
          marginBottom: "20px"
        }}
      >
        <h1
        style={{
        fontSize: "64px",
        color: "#003366",
        marginBottom: "30px"
        }}
        >
        TOR Production Control
    </h1>
        <p
        style={{
        fontSize: "22px",
        color: "#666"
         }}
    >
      Collaborate. Create. Celebrate.
</p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: "20px"
        }}
      >
        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "10px",
            minHeight: "400px"
          }}
        >
          <h2>Calendar</h2>
        </div>

        <div>
          <div
            style={{
              background: "white",
              padding: "15px",
              borderRadius: "10px",
              marginBottom: "15px"
            }}
          >
            <h3>Team Alliance</h3>
            <p>Placeholder content</p>
          </div>

          <div
            style={{
              background: "white",
              padding: "15px",
              borderRadius: "10px",
              marginBottom: "15px"
            }}
          >
            <h3>Fact of the Day</h3>
            <p>Placeholder content</p>
          </div>

          <div
            style={{
              background: "white",
              padding: "15px",
              borderRadius: "10px"
            }}
          >
            <h3>Announcements</h3>
            <p>Placeholder content</p>
          </div>
        </div>
      </div>

      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "10px",
          marginTop: "20px"
        }}
      >
        <h2>Upcoming Events</h2>
      </div>

      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "10px",
          marginTop: "20px"
        }}
      >
        <h2>Team Highlights</h2>
      </div>
    </div>
  );
}

export default App;