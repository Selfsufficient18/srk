import { Routes, Route, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
});

const cardStyle = {
  background: "white",
  padding: "30px",
  borderRadius: "12px",
  boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
  textAlign: "center",
  width: "350px"
};

function Home() {
  const navigate = useNavigate();
  

  return (
    <div>

      <nav style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "15px",
        background: "black",
        color: "white"
      }}>
        <h2>Stree Raksha</h2>
        <div>
          <button onClick={() => navigate("/login")} style={{marginRight: "10px"}}>Login</button>
          <button onClick={() => navigate("/register")}>Register</button>
        </div>
      </nav>

      <section style={{
        textAlign: "center",
        padding: "100px"
      }}>
        <h1>Your Safety Matters</h1>
        <p>Instant help when you need it the most</p>
        <button onClick={() => navigate("/register")} style={{
          padding: "10px 20px",
          background: "red",
          color: "white",
          border: "none"
        }}>
          Get Started
        </button>
      </section>

    </div>
  );
}

import { useState } from "react";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    const res = await fetch("http://localhost:5000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (res.ok) {
      localStorage.setItem("user", JSON.stringify(data.user));
      alert("Login successful");
      navigate("/dashboard");
    } else {
      alert(data.message);
    }
  };

  return (
    <div style={{
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  }}>
        <h2>Login</h2>

      <input placeholder="Email" onChange={e => setEmail(e.target.value)} /><br /><br />
      <input placeholder="Password" type="password" onChange={e => setPassword(e.target.value)} /><br /><br />

      <button onClick={handleLogin}>Login</button>
      </div>
  );
}

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [contacts, setContacts] = useState("");
  

  const handleRegister = async () => {
    const res = await fetch("http://localhost:5000/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
     body: JSON.stringify({
  name,
  email,
  password,
  contacts: contacts.split(",")
})
    });

    const data = await res.json();
    alert(data.message);
  };

  return (
    <div style={{
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  }}>
      <h2>Register</h2>

      <input placeholder="Name" onChange={e => setName(e.target.value)} /><br /><br />
      <input placeholder="Email" onChange={e => setEmail(e.target.value)} /><br /><br />
      <input placeholder="Password" type="password" onChange={e => setPassword(e.target.value)} /><br /><br />
      <input 
  placeholder="Emergency Contacts (comma separated)"
  onChange={e => setContacts(e.target.value)}
/>
      <button onClick={handleRegister}>Register</button>
    </div>
  );
}

function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();

  return (
    <div style={{
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  }}>
     
      <h2>Welcome, {user?.name}</h2>
      <p>How can we help you?</p>

      <button 
        style={{margin: "10px", padding:"10px 20px"}}
      >
        Rakshak
      </button>

      <button 
        onClick={() => navigate("/raksha")}
        style={{
          margin: "10px",
          padding:"15px 30px",
          background:"red",
          color:"white",
          fontSize:"18px",
          border:"none",
          borderRadius:"8px"
        }}
      >
        🚨 Need Raksha
      </button>

      <button 
        style={{margin: "10px", padding:"10px 20px"}}
      >
        Rakshak + Raksha
      </button>
      <button onClick={() => {
  localStorage.removeItem("user");
  window.location.href = "/";
}}>
  Logout
</button>
<button 
  onClick={() => navigate("/history")}
  style={{margin: "10px"}}
>
  View History
</button>
    </div>
  );
}

function Raksha() {
  const [location, setLocation] = useState(null);
  const [alert, setAlert] = useState(false);
  const [recording, setRecording] = useState(false);
  const [history, setHistory] = useState([]);

  useEffect(() => {
  const user = JSON.parse(localStorage.getItem("user"));

  fetch(`http://localhost:5000/sos/${user._id}`)
    .then(res => res.json())
    .then(data => setHistory(data));
}, []);
const isUnsafeArea = () => {
  if (!location) return false;

  let count = 0;

  history.forEach(item => {
    const distance = Math.abs(item.lat - location.lat) + Math.abs(item.lng - location.lng);

    if (distance < 0.01) count++;
  });

  return count >= 2; // threshold
};
  const handleSOS = async () => {
  try {
    // 🎤 FIRST: Ask for microphone
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

    const mediaRecorder = new MediaRecorder(stream);
    let chunks = [];

    mediaRecorder.ondataavailable = (event) => {
      chunks.push(event.data);
    };
h
    mediaRecorder.onstart = () => {
      setRecording(true);
      console.log("Recording started");
    };

    mediaRecorder.start();

    setTimeout(() => {
      mediaRecorder.stop();
      setRecording(false);
      console.log("Recording stopped");
    }, 10000);

    // 📍 THEN: Get location
   navigator.geolocation.getCurrentPosition(async (pos) => {
  const coords = {
    lat: pos.coords.latitude,
    lng: pos.coords.longitude
  };

  setLocation(coords);
  setAlert(true);

  const user = JSON.parse(localStorage.getItem("user"));

  await fetch("http://localhost:5000/sos", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      userId: user._id,
      lat: coords.lat,
      lng: coords.lng
    })
  });

  alert("Alert sent to your trusted contacts!");
});
    

  } catch (err) {
    console.log(err);
    alert("Microphone permission denied or not supported");
  }
};

  return (
  <div style={{
    textAlign: "center",
    padding: "40px",
    background: "white",
    borderRadius: "10px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)"
  }}>
    <h2>Emergency Help</h2>

    {!alert ? (
      <button
        onClick={handleSOS}
        style={{
          width: "150px",
          height: "150px",
          borderRadius: "50%",
          background: "red",
          color: "white",
          fontSize: "24px",
          border: "none"
        }}
      >
        SOS
      </button>
    ) : (
      <div>
        <h3 style={{ color: "red" }}>🚨 Help is being sent</h3>
        <p>Latitude: {location?.lat}</p>
        <p>Longitude: {location?.lng}</p>
        {recording && <p>🎤 Recording in progress...</p>}
        {location && (
  <MapContainer
    center={[location.lat, location.lng]}
    zoom={15}
    style={{ height: "300px", width: "100%", marginTop: "20px" }}
  >
    <TileLayer
      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
    />
    <Marker position={[location.lat, location.lng]}>
      <Popup>You are here</Popup>
    </Marker>
  </MapContainer>
)}
{isUnsafeArea() && (
  <p style={{ color: "orange", fontWeight: "bold" }}>
    ⚠️ This area has multiple emergency reports
  </p>
)}
      </div>
      
    )}
  </div>
);
}
function History() {
  const [data, setData] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetch(`http://localhost:5000/sos/${user._id}`)
      .then(res => res.json())
      .then(data => setData(data));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Your SOS History</h2>

      {data.map((item, index) => (
        <div key={index} style={{
          margin: "10px 0",
          padding: "10px",
          border: "1px solid gray"
        }}>
          <p>Lat: {item.lat}</p>
          <p>Lng: {item.lng}</p>
          <p>Time: {new Date(item.time).toLocaleString()}</p>
        </div>
      ))}
    </div>
  );
}
function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/raksha" element={<Raksha />} />
      <Route path="/history" element={<History />} />
    </Routes>
  );
}

export default App;