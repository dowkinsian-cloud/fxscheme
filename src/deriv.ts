
const DERIV_APP_ID = "YOUR_DERIV_APP_ID";

export function connectToDeriv() {
  const socket = new WebSocket(
    `wss://ws.derivws.com/websockets/v3?app_id=${DERIV_APP_ID}`
  );

  socket.onopen = () => {
    console.log("Connected to Deriv");
    socket.send(JSON.stringify({ ping: 1 }));
  };

  socket.onmessage = (event) => {
    const data = JSON.parse(event.data);
    console.log("Deriv response:", data);
  };

  socket.onerror = (error) => {
    console.error("Deriv connection error:", error);
  };

  socket.onclose = () => {
    console.log("Deriv connection closed");
  };

  return socket;
}
