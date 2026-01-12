import DestinationCard from "@/Components/DestinationCard";

const destinations = [
  {
    name: "Goa",
    description: "Famous for beaches, nightlife, and water sports.",
  },
  {
    name: "Manali",
    description: "Snowy mountains, adventure sports, and scenic beauty.",
  },
  {
    name: "Jaipur",
    description: "Royal palaces, forts, and rich cultural heritage.",
  },
  {
    name: "Kerala",
    description: "Backwaters, greenery, and peaceful nature.",
  },
];

export default function DestinationsPage() {
  return (
    <div className="min-h-screen bg-sky-50 py-16 px-6">
      <h1 className="text-4xl font-bold text-center text-sky-600 mb-12">
        Destinations
      </h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {destinations.map((item, index) => (
          <DestinationCard key={index} {...item} />
        ))}
      </div>
    </div>
  );
}
