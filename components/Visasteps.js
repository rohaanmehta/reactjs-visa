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

const Visasteps = () => {
  // const scrollAnimation = useMemo(() => getScrollAnimation(), []);

  return (
    <section className="steps-section">
      <h2 className="title">
        We Complete Every <span>STEP CAREFULLY</span>
      </h2>

      <div className="steps">

        <div className="step">
          {/* <span className="step-number">1</span> */}
          <div className="icon">
            <img src="https://cdn-icons-png.flaticon.com/512/8062/8062211.png" alt="" />
          </div>
          <h3>Apply Online</h3>
          <p>Visit our exclusive platform and fill in the required details hassle-free to meet criteria.</p>
        </div>

        {/* <div className="connector c1"></div> */}

        <div className="step">
          {/* <span className="step-number">2</span> */}
          <div className="icon">
            <img src="https://cdn-icons-png.flaticon.com/512/2693/2693507.png" alt="" />
          </div>
          <h3>Get An Appointment</h3>
          <p>Effortlessly receive an appointment schedule & meet our professionals for expert guidance.</p>
        </div>

        {/* <div className="connector c2"></div> */}

        <div className="step">
          {/* <span className="step-number">3</span> */}
          <div className="icon">
            <img src="https://cdn-icons-png.flaticon.com/512/888/888034.png" alt="" />
          </div>
          <h3>Submit Documents</h3>
          <p>Send us all the relevant documents to verify and process your visa application.</p>
        </div>

        {/* <div className="connector c3"></div> */}

        <div className="step">
          {/* <span className="step-number">4</span> */}
          <div className="icon">
            <img src="https://cdn-icons-png.flaticon.com/512/3581/3581553.png" alt="" />
          </div>
          <h3>Receive Your Visa</h3>
          <p>Once approved, you'll receive your visas instantly with our hassle-free procedure.</p>
        </div>

      </div>
    </section>
  );
};

export default Visasteps;
