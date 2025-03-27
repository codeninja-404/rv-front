const RVActivities = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-14">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-serif font-bold mb-1">
          Inspired by KOA & Willow
        </h1>
        <h1 className="text-3xl font-serif font-bold">Tree RV</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Dining Recommendations */}
        <div className="flex flex-col">
          <div className=" mb-3 overflow-hidden">
            <img
              src="/searchimg.png"
              alt="People being served food"
              className="w-full h-64 object-cover"
            />
          </div>
          <h3 className="font-serif font-bold text-lg my-5">
            Dining Recommendations
          </h3>
          <p className="text-sm text-gray-700 leading-relaxed">
            There are many variations of pass of lorem tum available but the
            majority have suffered alteration in some form.
          </p>
        </div>

        {/* Boat Rentals */}
        <div className="flex flex-col">
          <div className=" mb-3 overflow-hidden">
            <img
              src="/searchimg.png"
              alt="Boat on water"
              className="w-full h-64 object-cover"
            />
          </div>
          <h3 className="font-serif font-bold text-lg my-5">Boat Rentals</h3>
          <p className="text-sm text-gray-700 leading-relaxed">
            There are many variations of pass of lorem tum available but the
            majority have suffered alteration in some form.
          </p>
        </div>

        {/* Fishing & Swimming Spots */}
        <div className="flex flex-col">
          <div className=" mb-3 overflow-hidden">
            <img
              src="/searchimg.png"
              alt="People fishing by a lake"
              className="w-full h-64 object-cover"
            />
          </div>
          <h3 className="font-serif font-bold text-lg my-5">
            Fishing & Swimming Spots
          </h3>
          <p className="text-sm text-gray-700 leading-relaxed">
            There are many variations of pass of lorem tum available but the
            majority have suffered alteration in some form.
          </p>
        </div>

        {/* Hiking Trails */}
        <div className="flex flex-col">
          <div className=" mb-3 overflow-hidden">
            <img
              src="/searchimg.png"
              alt="People hiking on a trail"
              className="w-full h-64 object-cover"
            />
          </div>
          <h3 className="font-serif font-bold text-lg my-5">Hiking Trails</h3>
          <p className="text-sm text-gray-700 leading-relaxed">
            There are many variations of pass of lorem tum available but the
            majority have suffered alteration in some form.
          </p>
        </div>
      </div>
    </div>
  );
};

export default RVActivities;
