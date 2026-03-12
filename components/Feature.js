import Image from "next/image";
import React, { useMemo } from "react";
import { motion } from "framer-motion";
import getScrollAnimation from "../utils/getScrollAnimation";
import ScrollAnimationWrapper from "./Layout/ScrollAnimationWrapper";

const features = [
  "Trusted Visa Experts.",
  "End-to-End Support.",
  "Fast & Hassle-Free Process",
  "Customer-First Approach."
]

const Feature = () => {
  const scrollAnimation = useMemo(() => getScrollAnimation(), []);

  return (
    <div
      className="max-w-screen-xl mt-8 mb-6 sm:mt-14 sm:mb-14 px-6 sm:px-8 lg:px-16 mx-auto"
      id="services"
    >
      <div className="grid grid-flow-row sm:grid-flow-col grid-cols-1 sm:grid-cols-2 gap-8 p  y-8 my-12">
        <ScrollAnimationWrapper className="flex w-full justify-end">
          <motion.div className="h-full w-full p-4" variants={scrollAnimation}>
            <Image
              src="/assets/Illustration2.png"
              alt="VPN Illustrasi"
              layout="responsive"
              quality={100}
              height={414}
              width={508}
            />
          </motion.div>
        </ScrollAnimationWrapper>
        <ScrollAnimationWrapper>

          <motion.div className="flex flex-col justify-center ml-auto w-full lg:w-9/12" variants={scrollAnimation}>
            <span className="" style={{ fontSize: '34px', fontWeight: '600', color: 'red' }}>
              <span style={{ fontSize: "22px", color: "black" }}>About</span> Riya Visa Services
            </span>
            <p className="my-2 text-black-500" style={{ fontSize: '12px', color: 'solid grey' }}>
              Visa is the most crucial document for a traveller as it is the only document which can make or break your travel plans. But not to worry, our specialised Visa department offers proficient and value-enhanced Visa services which ensure timely delivery of your Visa.Our travel experts are professionals with several years of experience and good knowledge on Visa regulations for various countries.
            </p>
            <p className="my-2 text-black-500" style={{ fontSize: '12px', color: 'solid grey' }}>
              With over 300 dedicated employees for Visa Service, we are regarded as one of the best in the industry. Our travel experts are professionals with several years of experience and good knowledge on Visa regulations for various countries.
            </p>



            <ul className="text-black-500 self-start list-inside ml-8">
              {features.map((feature, index) => (
                <motion.li
                  className="relative circle-check custom-list"
                  custom={{ duration: 2 + index }}
                  variants={scrollAnimation}
                  key={feature}
                  whileHover={{
                    scale: 1.1,
                    transition: {
                      duration: .2
                    }
                  }}>
                  {feature}
                </motion.li>
              )
              )}
            </ul>
          </motion.div>
        </ScrollAnimationWrapper>
      </div>
    </div>
  );
};

export default Feature;
