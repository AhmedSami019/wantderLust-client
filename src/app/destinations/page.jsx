import DestinationCard from "@/components/DestinationCard";
import { getDestinations } from "@/lib/data";

const DestinationsPage = async () => {

  const destinations = await getDestinations();
  return (
    <div>
      <h2 className="text-2xl font-bold my-5">All destination</h2>
      <div className="grid gird-cols-2 md:grid-cols-3 lg:grid-cols-4  gap-5">
        {destinations.map((destination) => (
          <DestinationCard
            key={destination._id}
            destination={destination}
          ></DestinationCard>
        ))}
      </div>
    </div>
  );
};

export default DestinationsPage;
