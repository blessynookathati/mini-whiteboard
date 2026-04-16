# 🎨 Real-Time Collaborative Whiteboard

A production-ready real-time collaborative whiteboard built using **React, Socket.io, and Canvas API**.  
This application allows multiple users to draw, interact, and collaborate live on a shared canvas.

---

## 🚀 Live Features

- ✏️ Freehand drawing (Pen tool)
- ▭ Rectangle drawing tool
- 🔁 Undo / Redo functionality
- 👥 Real-time multi-user collaboration
- 🖱 Live cursor tracking
- 📡 WebSocket-based instant sync
- 🧠 State management using canvas snapshots
- 🐳 Dockerized full-stack setup
- ❤️ Clean and responsive UI

---

## 🏗️ Tech Stack

| Layer       | Technology |
|------------|-----------|
| Frontend   | React + Vite |
| Backend    | Node.js + Express |
| Realtime   | Socket.io |
| Graphics   | HTML5 Canvas API |
| Deployment | Docker |

---

## 📂 Project Structure
whiteboard-app/
│
├── backend/
│ ├── index.js
│ ├── package.json
│ └── Dockerfile
│
├── frontend/
│ ├── src/
│ │ ├── App.jsx
│ │ ├── Whiteboard.jsx
│ │ ├── main.jsx
│ │ └── index.css
│ ├── package.json
│ ├── Dockerfile
│ └── vite.config.js
│
├── docker-compose.yml
├── .env.example
└── submission.json


---

## ⚙️ How It Works

### 🔄 Workflow

1. User opens the app and connects via WebSocket  
2. Drawing actions are captured on Canvas  
3. Events are emitted using Socket.io  
4. Server broadcasts events to all users  
5. All clients update canvas in real-time  

---

## 🖼️ Application Flow Diagram

![Workflow Diagram](https://via.placeholder.com/800x400?text=Whiteboard+Workflow)

👉 Replace this with your own screenshot later

---

## 🧠 Core Features Explained

| Feature | Description |
|--------|------------|
| Drawing | Continuous smooth pen drawing using previous coordinates |
| Rectangle Tool | Draw fixed-size rectangles on click |
| Undo/Redo | Canvas state stored using image snapshots |
| Cursor Tracking | Displays live position of other users |
| Multi-user Sync | Real-time updates using WebSockets |
| Users Count | Shows number of active users |

---

## 📡 API Endpoints

| Endpoint | Method | Description |
|---------|-------|------------|
| `/health` | GET | Check server status |

---

## 🔌 WebSocket Events

| Event | Direction | Description |
|------|----------|------------|
| draw | Client → Server | Send drawing data |
| draw | Server → Clients | Broadcast drawing |
| rect | Client → Server | Send rectangle data |
| cursor | Client → Server | Send cursor position |
| users | Server → Clients | Active users count |

---

## 🐳 Docker Setup

### Build and Run

```bash
docker-compose up --build

Access App
Frontend → http://localhost:3000
Backend → http://localhost:3001
🧪 Testing Support

The app includes required attributes for testing:

data-testid="canvas"
data-testid="tool-pen"
data-testid="tool-rectangle"
data-testid="undo-button"
data-testid="redo-button"
data-testid="user-list"
data-testid="remote-cursor"

🔐 Environment Variables

Create .env file:

PORT=3001
📌 Future Improvements
🎨 Color picker & brush size
📄 Save/load whiteboard data
🔐 Authentication (OAuth)
🧩 Shape tools (circle, arrow)
📱 Mobile responsiveness
