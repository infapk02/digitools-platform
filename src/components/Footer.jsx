import { RiFacebookBoxFill, RiInstagramFill, RiTwitterXFill } from "@remixicon/react";

const Footer = () => {
  return (
    <>
      <section className="w-ful h-fit py-10 bg-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-6 px-2 lg:px-0">
            <div className="lg:col-span-3 text-white">
              <h3 className="text-2xl lg:text-4xl font-medium">DigiTools</h3>
              <p className="text-base text-white mt-5">
                Premium digital tools for creators, professionals, and businesses. Work smarter with our suite of
                powerful tools.
              </p>
            </div>

            <div className="lg:col-span-2 text-white">
              <h3 className="text-xl font-medium">Product</h3>
              <ul className="text-base mt-5 space-y-5">
                <li>
                  <a href="#">Features</a>
                </li>

                <li>
                  <a href="#">Pricing</a>
                </li>

                <li>
                  <a href="#">Templates</a>
                </li>

                <li>
                  <a href="#">Integrations</a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2 text-white">
              <h3 className="text-xl font-medium">Company</h3>
              <ul className="text-base mt-5 space-y-5">
                <li>
                  <a href="#">About</a>
                </li>

                <li>
                  <a href="#">Blog</a>
                </li>

                <li>
                  <a href="#">Careers</a>
                </li>

                <li>
                  <a href="#">Press</a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2 text-white">
              <h3 className="text-xl font-medium">Resources</h3>
              <ul className="text-base mt-5 space-y-5">
                <li>
                  <a href="#">Documentation</a>
                </li>

                <li>
                  <a href="#">Help Center</a>
                </li>

                <li>
                  <a href="#">Community</a>
                </li>

                <li>
                  <a href="#">Contact</a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3 text-white">
              <h3 className="text-xl font-medium">Social Links</h3>

              <div className="mt-5 flex gap-5 text-2xl">
                <div className="bg-white text-black p-2 rounded-full cursor-pointer">
                  <RiInstagramFill />
                </div>

                <div className="bg-white text-black p-2 rounded-full cursor-pointer">
                  <RiFacebookBoxFill />
                </div>

                <div className="bg-white text-black p-2 rounded-full cursor-pointer">
                  <RiTwitterXFill />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Footer;
