// import Image from "next/image";
// import React, { useMemo } from "react";
// import { motion } from "framer-motion";
// import getScrollAnimation from "../utils/getScrollAnimation";
// import ScrollAnimationWrapper from "./Layout/ScrollAnimationWrapper";

// const features = [
//   "Powerfull online protection.",
//   "Internet without borders.",
//   "Supercharged VPN",
//   "No specific time limits."
// ]

const Banner = () => {
  // const scrollAnimation = useMemo(() => getScrollAnimation(), []);

  return (
    <div className="w-100" id="banner">
      <img src="/assets/banner-visa.jpg" alt="Banner Visa" className="w-100" />
    </div>
  );
};

export default Banner;
