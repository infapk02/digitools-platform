const Counter = () => {
  return (
    <>
      <section className="w-full h-fit py-10 bg-linear-to-r from-purple-600 to-purple-500">
        <div className="max-w-7xl py-4 lg:py-10 mx-auto flex justify-between items-center">
          <div className="text-white text-center flex-1 border-r border-white">
            <h2 className="text-3xl lg:text-7xl font-medium">50K+</h2>
            <p className="text-base lg:text-xl">Active Users</p>
          </div>

          <div className="text-white text-center flex-1 border-r border-white">
            <h2 className="text-3xl lg:text-7xl font-medium">200+</h2>
            <p className="text-base lg:text-xl">Premium Tools</p>
          </div>

          <div className="text-white text-center flex-1">
            <h2 className="text-3xl lg:text-7xl font-medium">4.9</h2>
            <p className="text-base lg:text-xl">Rating</p>
          </div>
        </div>
      </section>
    </>
  );
};

export default Counter;
