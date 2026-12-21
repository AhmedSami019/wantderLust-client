import BookingCard from "@/components/BookingCard";
import { DeleteModal } from "@/components/DeleteModal";
import { EditModal } from "@/components/EditModal";
import { getSingleDestination } from "@/lib/data";
import Image from "next/image";

const DestinationDetails = async ({ params }) => {
  const { id } = await params;
  const destinationDetails = await getSingleDestination(id);
  const {
    _id,
    destinationName,
    country,
    price,
    category,
    imageUrl,
    description,
  } = destinationDetails;
  if(destinationDetails.message == "unauthorize"){
    return <h2 className="text-2xl font-bold">{destinationDetails.message}</h2>
  }
  return (
    <div>
      <Image
        className="w-6/12 mx-auto mt-5"
        src={imageUrl}
        alt={destinationName}
        height={500}
        width={500}
      ></Image>
      <section className="w-6/12 mx-auto my-5 flex justify-between">
        <div>
          <h2 className="text-2xl font-bold">
            Destination : {destinationName}
          </h2>
          <p>Country: {country}</p>
          <p>Category: {category}</p>
          <p>Price: {price}</p>
          <p>Description: {description}</p>
        </div>
        <div>
          <BookingCard destinationDetails={destinationDetails}></BookingCard>
        </div>
      </section>
      <div className="w-6/12 mx-auto my-5 space-x-3">
        <EditModal destinationDetails={destinationDetails}></EditModal>
        <DeleteModal destinationDetails={destinationDetails}></DeleteModal>
      </div>
    </div>
  );
};

export default DestinationDetails;
