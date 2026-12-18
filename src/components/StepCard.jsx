const StepCard = ({ icon, heading, subtitle, badge }) => {
  return (
    <>
      <div className="p-5 bg-white rounded-lg shadow relative flex flex-col gap-4 items-center py-30">
        <div className="w-20 h-20 bg-purple-200 rounded-full flex justify-center items-center">{icon}</div>

        <div className="text-center space-y-3">
          <h3 className="text-2xl lg:text-4xl text-slate-700 font-medium">{heading}</h3>
          <p className="text-base text-slate-500">{subtitle}</p>
        </div>

        <div className="absolute top-3 right-3 w-10 h-10 bg-linear-to-r from-purple-700 to-purple-500 rounded-full flex justify-center items-center text-white font-medium text-lg">
          {badge}
        </div>
      </div>
    </>
  );
};

export default StepCard;
