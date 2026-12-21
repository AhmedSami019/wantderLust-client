import { headers } from "next/headers";
import { auth } from "./auth";

// jwt
const getToken = async () => {
  const { token } = await auth.api.getToken({
    headers: await headers(),
  });
  return token
};

export const getDestinations = async () => {
  const res = await fetch(`http://localhost:5000/destinations`);
  const data = await res.json();
  return data;
};

export const getSingleDestination = async (id) => {
    const token = await getToken()
  const res = await fetch(`http://localhost:5000/destinations/${id}`, {
    headers: {
      authorization: `Bearer ${token}`,
    },
  });
  const data = await res.json();
  return data;
};

export const getMyBookings = async (id) => {
  const res = await fetch(`http://localhost:5000/bookings/${id}`);
  const data = await res.json();
  return data;
};
