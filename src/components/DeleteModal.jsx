"use client";

import { TrashBin } from "@gravity-ui/icons";
import {AlertDialog, Button} from "@heroui/react";
import { redirect } from "next/navigation";

export function DeleteModal({destinationDetails}) {
    const {_id} = destinationDetails

    // delete handler
    const handleDeleteDestination = async(id)=>{
        const res = await fetch(`http://localhost:5000/destinations/${id}`, {
            method: "DELETE"
        })
        const data = await res.json()
        if(data.deletedCount){
            redirect('/destinations')
            console.log(data, "data");
        }
    }

  return (
    <AlertDialog>
      <Button className={"text-red-500 border-red-500"} variant="outline"><TrashBin></TrashBin> Delete</Button>
      <AlertDialog.Backdrop>
        <AlertDialog.Container>
          <AlertDialog.Dialog className="sm:max-w-100">
            <AlertDialog.CloseTrigger />
            <AlertDialog.Header>
              <AlertDialog.Icon status="danger" />
              <AlertDialog.Heading>Delete project permanently?</AlertDialog.Heading>
            </AlertDialog.Header>
            <AlertDialog.Body>
              <p>
                This will permanently delete <strong>My Awesome Project</strong> and all of its
                data. This action cannot be undone.
              </p>
            </AlertDialog.Body>
            <AlertDialog.Footer>
              <Button slot="close" variant="tertiary">
                Cancel
              </Button>
              <Button onClick={()=>handleDeleteDestination(_id)} slot="close" variant="danger">
                <TrashBin></TrashBin>
                Delete 
              </Button>
            </AlertDialog.Footer>
          </AlertDialog.Dialog>
        </AlertDialog.Container>
      </AlertDialog.Backdrop>
    </AlertDialog>
  );
}