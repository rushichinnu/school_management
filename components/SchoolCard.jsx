const SchoolCard = ({ school }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="aspect-w-16 aspect-h-9">
        {school.image ? (
          <img
            src={school.image}
            alt={school.name}
            className="w-full h-48 object-cover"
          />
        ) : (
          <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
            <span className="text-gray-500 text-sm">No Image</span>
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          {school.name}
        </h3>
        <p className="text-gray-600 text-sm mb-1">{school.address}</p>
        <p className="text-gray-600 text-sm font-medium">{school.city}</p>
      </div>
    </div>
  );
};

export default SchoolCard;
