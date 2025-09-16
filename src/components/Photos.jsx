import { FaPlusSquare, FaBook } from "react-icons/fa"; // icons
import photo1 from "../assets/ME.jpg";
import photo2 from "../assets/a.jpg";
import photo3 from "../assets/a.jpg";
import photo4 from "../assets/view.jpg";

function Photos() {
  const albums = [
    { cover: photo2, name: "Uploads", count: 24 },
    { cover: photo3, name: "Mobile uploads", count: 12 },
    { cover: photo1, name: "Profile pictures", count: 11 },
    { cover: photo4, name: "Cover Photos", count: 1 },
  ];

  return (
    <div style={{ padding: "8px", fontFamily: "sans-serif" }}>
    
      <div
        style={{
          display: "flex",
          gap: "8px", 
          marginTop: "6px",
          marginBottom: "10px", 
        }}
      >
        <button
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#f0f2f5",
            border: "none",
            borderRadius: "6px",
            padding: "14px 0",
            cursor: "pointer",
            fontWeight: "600",
            fontSize: "16px",
          }}
        >
          <FaPlusSquare style={{ marginRight: "8px", fontSize: "20px" }} /> Post
          photos
        </button>

        <button
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#f0f2f5",
            border: "none",
            borderRadius: "6px",
            padding: "14px 0",
            cursor: "pointer",
            fontWeight: "600",
            fontSize: "16px",
          }}
        >
          <FaBook style={{ marginRight: "8px", fontSize: "20px" }} /> Create
          album
        </button>
      </div>

      {/* Album list */}
      {albums.map((album, index) => (
        <div
          key={index}
          style={{
            display: "flex",
            alignItems: "center",
            marginBottom: "12px",
          }}
        >
          {/* Album Cover */}
          <img
            src={album.cover}
            alt={album.name}
            style={{
              width: "60px",
              height: "60px",
              borderRadius: "6px",
              objectFit: "cover",
              marginRight: "10px",
            }}
          />

          {/* Album Info */}
          <div>
            <p style={{ margin: 0, fontWeight: "bold" }}>{album.name}</p>
            <p style={{ margin: 0, fontSize: "14px", color: "gray" }}>
              {album.count} photos
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Photos;
