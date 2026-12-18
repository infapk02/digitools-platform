const Workflow = () => {
  return (
    <>
      <section className="py-20 bg-linear-to-r from-purple-700 to-purple-500 text-center text-white flex flex-col items-center px-2 lg:px-0">
        <h2 className="text-2xl lg:text-4xl font-medium">Ready to Transform Your Workflow?</h2>
        <p className="text-sm lg:text-base mt-3 ">
          Join thousands of professionals who are already using Digitools to work smarter. <br /> Start your free trial
          today.
        </p>

        <div className="flex flex-col items-center gap-3 mt-6">
          <div className="flex gap-3 mt-3">
            <button className="bg-white text-purple-700 text-sm lg:text-base py-2 lg:py-3 px-4 rounded-full capitalize cursor-pointer font-medium">
              explore products
            </button>

            <button className="border-2 border-white text-white text-sm lg:text-base py-2 lg:py-3 px-6 rounded-full capitalize cursor-pointer font-medium">
              view pricing
            </button>
          </div>
          <p className="text-base">14-day free trial • No credit card required • Cancel anytime</p>
        </div>
      </section>
    </>
  );
};

export default Workflow;
