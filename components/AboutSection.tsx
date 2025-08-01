import React from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import { Container } from "./container";

const AboutSection = () => {
  return (
    <Container id="about"  className="py-[4.5rem] xl:!py-24 lg:!py-24 md:!py-24">
      <div className="flex flex-wrap mx-[-15px] xl:mx-[-35px] lg:mx-[-20px] mt-[-50px] !mb-[4.5rem] items-center">
        <div className="xl:w-6/12 lg:w-6/12 w-full flex-[0_0_auto] xl:px-[35px] lg:px-[20px] px-[15px] mt-[50px] max-w-full !relative xl:!order-2 lg:!order-2">
          <div className="shape bg-size-[0.75rem_0.75rem] primary bg-[radial-gradient(#25703c_2px,transparent_2.5px)] !w-[6rem] !h-[10rem] absolute z-[1] opacity-50 top-[3rem] left-[5.5rem]"></div>
          <div className="flex flex-wrap !relative overlap-grid-2">
            <div className="item xl:w-[70%] xl:z-[3] xl:ml-[30%] xl:mt-0 lg:w-[70%] lg:z-[3] ml-[30%] mt-0 w-[70%] z-[3] md:ml-[30%] md:mt-0">
              <figure className="!rounded-[.4rem] shadow-[0_0_1.25rem_rgba(30,34,40,0.04)] relative">
                <Image
                  className="!rounded-[.4rem] "
                  src="/images/abt-img-1.png"
                  width={900}
                  height={900}
                  alt="image"
                />
              </figure>
            </div>
            <div className="item xl:w-[55%] xl:mt-[-45%] xl:z-[4] xl:ml-0 lg:w-[55%] lg:mt-[-45%] lg:z-[4] ml-0 w-[55%] mt-[-45%] z-[4]">
              <figure className="!rounded-[.4rem] shadow-[0_0_1.25rem_rgba(30,34,40,0.04)] relative">
                <Image
                  className="!rounded-[.4rem] "
                  width={900}
                  height={900}
                  src="/images/abt-img-2.png"
                  alt="image"
                />
              </figure>
            </div>
          </div>
        </div>
        <div className="xl:w-6/12 lg:w-6/12 w-full flex-[0_0_auto] xl:px-[35px] lg:px-[20px] px-[15px] mt-[50px] max-w-full">
          <h2 className="text-[calc(1.305rem_+_0.66vw)] font-bold xl:text-[1.8rem] leading-[1.3] !mb-3">
            Who Are We?
          </h2>
          <p className="lead !text-[1.05rem] !leading-[1.6] font-medium">
            African Agro Hub is a pan-African platform dedicated to transforming
            agriculture through innovation, collaboration, and inclusive access
            to opportunities. We believe in the power of agriculture as a force
            for economic development, food security, and community empowerment
            across the continent.
          </p>
          <p className="!mb-6">
            Our mission is to connect farmers, agribusinesses, and stakeholders
            with the tools, insights, and networks they need to thrive in a
            rapidly evolving agro-economy. From smart farming techniques to
            market access and value chain support, we’re building a future where
            African agriculture reaches its full potential.
          </p>
          <div className="flex flex-wrap mx-[-15px] mt-[-15px] xl:mx-[-20px]">
            <div className="xl:w-6/12 w-full flex-[0_0_auto] mt-[15px] xl:px-[20px] px-[15px] max-w-full">
              <ul className="pl-0 list-none bullet-bg bullet-soft-primary  !mb-0">
                <li className="relative pl-6">
                  <span>
                    <Check className=" w-4 h-4 p-[3px] text-[0.8rem] leading-none tracking-[normal] !text-center flex justify-center items-center bg-green-pea-200 text-green-pea-600 rounded-[100%] top-[0.2rem] before:content-['\e9dd'] before:align-middle before:table-cell absolute left-0"></Check>
                  </span>
                  <span>
                  Empowering farmers with modern tools, training, and agro-technology
                  </span>
                </li>
                <li className="relative pl-6 mt-3">
                  <span>
                    <Check className=" w-4 h-4 p-[3px] text-[0.8rem] leading-none tracking-[normal] !text-center flex justify-center items-center bg-green-pea-200 text-green-pea-600 rounded-[100%] top-[0.2rem] before:content-['\e9dd'] before:align-middle before:table-cell absolute left-0"></Check>
                  </span>
                  <span>
                  Facilitating access to reliable markets and distribution channels
                  </span>
                </li>
              </ul>
            </div>

            <div className="xl:w-6/12 w-full flex-[0_0_auto] mt-[15px] xl:px-[20px] px-[15px] max-w-full">
              <ul className="pl-0 list-none bullet-bg bullet-soft-primary  !mb-0">
                <li className="relative pl-6">
                  <span>
                    <Check className=" w-4 h-4 p-[3px] text-[0.8rem] leading-none tracking-[normal] !text-center flex justify-center items-center bg-green-pea-200 text-green-pea-600 rounded-[100%] top-[0.2rem] before:content-['\e9dd'] before:align-middle before:table-cell absolute left-0"></Check>
                  </span>
                  <span>Supporting climate-resilient and sustainable farming practices</span>
                </li>
                <li className="relative pl-6 mt-3">
                  <span>
                    <Check className=" w-4 h-4 p-[3px] text-[0.8rem] leading-none tracking-[normal] !text-center flex justify-center items-center bg-green-pea-200 text-green-pea-600 rounded-[100%] top-[0.2rem] before:content-['\e9dd'] before:align-middle before:table-cell absolute left-0"></Check>
                  </span>
                  <span>Strengthening Africa’s agricultural economy through collaboration</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default AboutSection;
