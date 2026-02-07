export const API = "http://localhost:5000/api";

export const loginApi = async (email, password) => {
  const res = await fetch(`${API}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  return res.json();
};

export const sendMessageApi = async (token, receiverId, text) => {
  const res = await fetch(`${API}/chat/send`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ receiverId, text }),
  });
  return res.json();
};
export const fetchChatsApi = async (token, friendId) => {
  const res = await fetch(`${API}/chat/${friendId}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      "Cache-Control": "no-cache",
      Pragma: "no-cache",
    },
    cache: "no-store",
  });
  return res.json();
};
