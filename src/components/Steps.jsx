import { Package, Rocket, User } from "lucide-react";
import StepCard from "./StepCard";

const Steps = () => {
  return (
    <>
      <section className="w-full h-fit py-10 bg-gray-50">
        <div className="max-w-7xl mx-auto py-2">
          {/* headings */}
          <div className="text-center">
            <h2 className="text-3xl lg:text-5xl font-medium text-slate-700">Get Started in 3 Steps</h2>
            <p className="text-base lg:text-lg text-slate-500 mt-3">
              Start using premium digital tools in minutes, not hours.
            </p>
          </div>

          {/* cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-14 px-2 lg:px-0">
            <StepCard
              badge={"01"}
              subtitle={"Sign up for free in seconds. No credit card required to get started."}
              heading={"Create Account"}
              icon={<User size={48} className="text-purple-700" />}
            />

            <StepCard
              badge={"02"}
              subtitle={"Browse our catalog and select the tools that fit your needs.."}
              heading={"Choose Products"}
              icon={<Package size={48} className="text-purple-700" />}
            />

            <StepCard
              badge={"03"}
              subtitle={"Download and start using your premium tools immediately.."}
              heading={"Start Creating"}
              icon={<Rocket size={48} className="text-purple-700" />}
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default Steps;
