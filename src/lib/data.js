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
    const token = await getToken()
  const res = await fetch(`https://wantder-lust-server.vercel.app/destinations`, {
    headers: {
        authorization : `Bearer ${token}`
    }
  });
  const data = await res.json();
  return data;
};

export const getSingleDestination = async (id) => {
    const token = await getToken()
  const res = await fetch(`https://wantder-lust-server.vercel.app/destinations/${id}`, {
    headers: {
      authorization: `Bearer ${token}`,
    },
  });
  const data = await res.json();
  return data;
};

export const getMyBookings = async (id) => {
    const token = await getToken()
  const res = await fetch(`http://localhost:5000/bookings/${id}`, {
    headers: {
        authorization: `Bearer ${token}`
    }
  });
  const data = await res.json();
  return data;
};
