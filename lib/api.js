// MockAPI bilan bog'lanish uchun funksiyalar
// Barcha buyurtmalar (aktiv va arxiv) shu endpointda saqlanadi

const BASE_URL = "https://69ce56e233a09f831b7d52bf.mockapi.io/test/test";

export async function getOrders() {
  const res = await fetch(BASE_URL, { cache: "no-store" });
  if (!res.ok) {
    throw new Error("Buyurtmalarni yuklab bo'lmadi");
  }
  return res.json();
}

export async function getOrder(id) {
  const res = await fetch(`${BASE_URL}/${id}`, { cache: "no-store" });
  if (!res.ok) {
    throw new Error("Buyurtma topilmadi");
  }
  return res.json();
}

export async function createOrder(order) {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(order),
  });
  if (!res.ok) {
    throw new Error("Buyurtma yaratib bo'lmadi");
  }
  return res.json();
}

export async function updateOrder(id, order) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(order),
  });
  if (!res.ok) {
    throw new Error("Buyurtmani yangilab bo'lmadi");
  }
  return res.json();
}

export async function deleteOrder(id) {
  const res = await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
  if (!res.ok) {
    throw new Error("Buyurtmani o'chirib bo'lmadi");
  }
  return res.json();
}
