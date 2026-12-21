"use client";

import { authClient } from "@/lib/auth-client";
import { Button, Modal } from "@heroui/react";
import { toast } from "react-toastify";

const DeleteBookingModal = ({ booking }) => {
    
  //   handler
  const handleCancelTrip = async () => {
    const {data: tokenData } = await authClient.token()
    const res = await fetch(`http://localhost:5000/bookings/${booking._id}`, {
      method: "DELETE",
      headers: {
        authorization: `Bearer ${tokenData?.token}`
      }
    });
    const data = await res.json();
    if (data.deletedCount) {
      toast.success("Delete successful");
    }
  };

  return (
    <Modal>
      <Modal.Trigger className="">
        <Button variant="danger" className={"w-full"}>
          Delete Trip
        </Button>
      </Modal.Trigger>
      <Modal.Backdrop>
        <Modal.Container>
          <Modal.Dialog className="sm:max-w-90">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Heading>Do you want to cancel the trip</Modal.Heading>
            </Modal.Header>
            <Modal.Body>
              <p>It will remove this is book from your collection</p>
            </Modal.Body>
            <Modal.Footer>
              <Button slot="close" variant="secondary">
                Cancel
              </Button>
              <Button onClick={handleCancelTrip} variant="danger" slot="close">
                Delete
              </Button>
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
};

export default DeleteBookingModal;
