const DestinationCard = ({ name, description }) => {
  return (
    <div className="bg-white border border-sky-100 rounded-2xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition">
      <h2 className="text-2xl font-bold text-sky-600 mb-2">{name}</h2>

      <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
    </div>
  );
};

export default DestinationCard;
