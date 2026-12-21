"use client";

import { authClient } from "@/lib/auth-client";
import { Button, Card, DateField, Label, Modal } from "@heroui/react";
import { BookmarkFill } from "@gravity-ui/icons";
import React, { useState } from "react";
import { toast } from "react-toastify";
import { redirect } from "next/navigation";

const BookingCard = ({ destinationDetails }) => {
  const {
    _id,
    destinationName,
    country,
    price,
    category,
    imageUrl,
    description,
  } = destinationDetails;

  //   user data
  const { data: session } = authClient.useSession();
  const user = session?.user;

  // date
  const [departureDate, setDepartureDate] = useState(null);
  const date = new Date(departureDate);

  // booking handler
  const handleBooking = async () => {
    const {data: tokenData} = await authClient.token()
    console.log(tokenData, "token data");
    const bookingData = {
      userId: user?.id,
      userName: user?.name,
      userImage: user?.image,
      destinationId: _id,
      destinationName,
      destinationImage: imageUrl,
      price,
      departureDate: date,
    };

    const res = await fetch(`http://localhost:5000/bookings`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        authorization : `Bearer ${tokenData?.token}`
      },
      body: JSON.stringify(bookingData),
    });

    const data = await res.json();
    if (data.insertedId) {
      toast.success("booking successful 🎉");
      redirect("/myBookings");
    }
  };
  return (
    <Card className="rounded-none w-80 border">
      <p className="text-sm text-gray-500">Starting form </p>
      <h2 className="text-3xl font-bold">${price}</h2>
      <p className="text-sm text-gray-500">Per person </p>
      <h2 className="text-lg font-medium">Departure Date</h2>
      <DateField
        className="w-full rounded-none"
        name="date"
        value={departureDate}
        onChange={setDepartureDate}
      >
        <Label>Date</Label>
        <DateField.Group>
          <DateField.Input>
            {(segment) => <DateField.Segment segment={segment} />}
          </DateField.Input>
        </DateField.Group>
      </DateField>
      <Modal>
        <Modal.Trigger className="">
          <Button className={"rounded-none w-full"}>
            <BookmarkFill></BookmarkFill> book now
          </Button>
        </Modal.Trigger>
        <Modal.Backdrop>
          <Modal.Container>
            <Modal.Dialog className="sm:max-w-90">
              <Modal.CloseTrigger />
              <Modal.Header>
                <Modal.Icon className="bg-accent-soft text-accent-soft-foreground">
                  <BookmarkFill />
                </Modal.Icon>
                <Modal.Heading>Booking</Modal.Heading>
              </Modal.Header>
              <Modal.Body>
                <p>You want to book this place for travel</p>
              </Modal.Body>
              <Modal.Footer>
                <Button slot="close" variant="secondary">
                  Cancel
                </Button>
                <Button onClick={handleBooking} slot="close">
                  <BookmarkFill />
                  Book
                </Button>
              </Modal.Footer>
            </Modal.Dialog>
          </Modal.Container>
        </Modal.Backdrop>
      </Modal>
    </Card>
  );
};

export default BookingCard;
