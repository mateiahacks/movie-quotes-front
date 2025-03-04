import axios from "./axios";

export const pusherInstance = async (
  socket_id: string,
  channel_name: string
) => {
  const response = await axios.post("/api/broadcasting/auth", {
    socket_id,
    channel_name,
  });
  return response;
};
