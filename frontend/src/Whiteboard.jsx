import { useEffect, useRef, useState } from "react";
import io from "socket.io-client";

const socket = io("http://localhost:3001");

export default function Whiteboard() {
  const canvasRef = useRef(null);
  const prev = useRef({ x: 0, y: 0 });

  const [drawing, setDrawing] = useState(false);
  const [tool, setTool] = useState("pen");
  const [users, setUsers] = useState(0);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });

  const undoStack = useRef([]);
  const redoStack = useRef([]);

  // ================= SOCKET EVENTS =================
  useEffect(() => {
    socket.on("draw", (data) => drawLine(data, false));
    socket.on("rect", (data) => drawRect(data, false));
    socket.on("cursor", (data) => setCursor(data));
    socket.on("users", (count) => setUsers(count));

    return () => {
      socket.off("draw");
      socket.off("rect");
      socket.off("cursor");
      socket.off("users");
    };
  }, []);

  // ================= CANVAS CONTEXT =================
  const getCtx = () => {
    const ctx = canvasRef.current.getContext("2d");
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    return ctx;
  };

  // ================= DRAW LINE =================
  const drawLine = (data, emit = true) => {
    const ctx = getCtx();

    ctx.beginPath();
    ctx.moveTo(data.x0, data.y0);
    ctx.lineTo(data.x1, data.y1);
    ctx.stroke();

    if (emit) socket.emit("draw", data);
  };

  // ================= DRAW RECTANGLE =================
  const drawRect = (data, emit = true) => {
    const ctx = getCtx();

    ctx.strokeRect(data.x, data.y, data.w, data.h);

    if (emit) socket.emit("rect", data);
  };

  // ================= MOUSE HANDLERS =================
  const startDrawing = (e) => {
    setDrawing(true);

    const rect = canvasRef.current.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    prev.current = { x, y };

    // save state for undo
    undoStack.current.push(
      getCtx().getImageData(0, 0, canvasRef.current.width, canvasRef.current.height)
    );
  };

  const stopDrawing = () => {
    setDrawing(false);
  };

  const draw = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // send cursor position
    socket.emit("cursor", { x, y });

    if (!drawing) return;

    if (tool === "pen") {
      drawLine({
        x0: prev.current.x,
        y0: prev.current.y,
        x1: x,
        y1: y
      });

      prev.current = { x, y };
    }
  };

  const handleRectangle = (e) => {
    if (tool !== "rectangle") return;

    const rect = canvasRef.current.getBoundingClientRect();

    drawRect({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      w: 100,
      h: 60
    });
  };

  // ================= UNDO / REDO =================
  const undo = () => {
    const ctx = getCtx();

    if (undoStack.current.length === 0) return;

    const lastState = undoStack.current.pop();
    redoStack.current.push(
      ctx.getImageData(0, 0, canvasRef.current.width, canvasRef.current.height)
    );

    ctx.putImageData(lastState, 0, 0);
  };

  const redo = () => {
    const ctx = getCtx();

    if (redoStack.current.length === 0) return;

    const state = redoStack.current.pop();
    undoStack.current.push(
      ctx.getImageData(0, 0, canvasRef.current.width, canvasRef.current.height)
    );

    ctx.putImageData(state, 0, 0);
  };

  // ================= TEST FUNCTION =================
  window.getCanvasState = () => {
    return getCtx().getImageData(
      0,
      0,
      canvasRef.current.width,
      canvasRef.current.height
    );
  };

  // ================= UI =================
  return (
    <div style={{ position: "relative" }}>
      <h3>Realtime Whiteboard</h3>

      {/* USERS */}
      <div data-testid="user-list">Users: {users}</div>

      {/* TOOLS */}
      <div>
        <button data-testid="tool-pen" onClick={() => setTool("pen")}>
          Pen
        </button>

        <button data-testid="tool-rectangle" onClick={() => setTool("rectangle")}>
          Rectangle
        </button>

        <button data-testid="undo-button" onClick={undo}>
          Undo
        </button>

        <button data-testid="redo-button" onClick={redo}>
          Redo
        </button>
      </div>

      <br />

      {/* CANVAS */}
      <canvas
        ref={canvasRef}
        width={800}
        height={500}
        style={{ border: "1px solid black" }}
        data-testid="canvas"
        onMouseDown={startDrawing}
        onMouseUp={stopDrawing}
        onMouseMove={draw}
        onClick={handleRectangle}
      />

      {/* REMOTE CURSOR */}
      <div
        data-testid="remote-cursor"
        style={{
          position: "absolute",
          left: cursor.x,
          top: cursor.y,
          width: 8,
          height: 8,
          background: "red",
          borderRadius: "50%",
          pointerEvents: "none"
        }}
      />
    </div>
  );
}