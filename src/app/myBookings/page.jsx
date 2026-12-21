import DeleteBookingModal from "@/components/DeleteBookingModal";
import { auth } from "@/lib/auth";
import { getMyBookings } from "@/lib/data";
import { Card } from "@heroui/react";
import { headers } from "next/headers";
import Image from "next/image";
import React from "react";

const MyBookingsPage = async () => {



  const session = await auth.api.getSession({
    headers: await headers(),
  });
  const user = session?.user;
  const bookings = await getMyBookings(user?.id);

  return (
    <div className="container mx-auto">
      <h2 className="text-2xl font-bold mb-10">My bookings</h2>
      {bookings.length === 0 ? (
        <h2>there is no booking</h2>
      ) : (
        <div className="space-y-5">
          {bookings.map((booking) => (
            <Card
              key={booking._id}
              className="w-full items-stretch md:flex-row border"
            >
              <div className="relative h-35 w-full shrink-0 overflow-hidden rounded-2xl sm:h-30 sm:w-30">
                <Image
                  height={300}
                  width={300}
                  alt="Cherries"
                  className="pointer-events-none absolute inset-0 h-full w-full scale-125 object-cover select-none"
                  loading="lazy"
                  src={booking.destinationImage}
                />
              </div>
              <div className="flex flex-1 flex-col gap-3">
                <Card.Header className="gap-1">
                  <Card.Title className="pe-8 text-xl font-bold">
                    {booking.destinationName}
                  </Card.Title>
                  <Card.Description>Price : {booking.price}</Card.Description>
                </Card.Header>
                <Card.Footer className="mt-auto flex w-full flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex flex-col">
                    <span className="text-md font-medium text-foreground">
                      {booking.userName}
                    </span>
                  </div>
                  <DeleteBookingModal booking={booking}></DeleteBookingModal>
                </Card.Footer>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBookingsPage;
