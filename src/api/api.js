const BASE_URL = "https://jsonplaceholder.typicode.com";

/* =========================
   REGISTER USER
========================= */
export const registerUser = async (userData) => {
  const res = await fetch(`${BASE_URL}/users`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userData),
  });

  if (!res.ok) {
    throw new Error("Failed to register");
  }

  return await res.json();
};

/* =========================
   LOGIN USER (fake example)
========================= */
export const loginUser = async (userData) => {
  const res = await fetch(`${BASE_URL}/users`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userData),
  });

  if (!res.ok) {
    throw new Error("Failed to login");
  }

  return await res.json();
};

/* =========================
   CREATE ORDER (CHECKOUT)
========================= */
export const createOrder = async ({ customer, items, total }) => {
  const res = await fetch(`${BASE_URL}/posts`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      customer,
      items,
      total,
      createdAt: new Date().toISOString(),
    }),
  });

  if (!res.ok) {
    throw new Error("Failed to create order");
  }

  return await res.json();
};
