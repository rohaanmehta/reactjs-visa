import React from "react";
import LogoVPN from "../../public/assets/Logo.svg";
import Facebook from "../../public/assets/Icon/facebook.svg";
import Twitter from "../../public/assets/Icon/twitter.svg";
import Instagram from "../../public/assets/Icon/instagram.svg";
const Footer = () => {
  return (
    <div className="bg-white-300 pt-44 pb-24">
      <div className="max-w-screen-xl w-full mx-auto px-6 sm:px-8 lg:px-16 grid grid-rows-6 sm:grid-rows-1 grid-flow-row sm:grid-flow-col grid-cols-3 sm:grid-cols-12 gap-4">
        <div className="row-span-2 sm:col-span-4 col-start-1 col-end-4 sm:col-end-5 flex flex-col items-start ">
          {/* <LogoVPN className="h-8 w-auto mb-6" /> */}
          <p className="mb-4">
            <strong className="font-medium">Riya Travel </strong> With over 300 dedicated employees for Visa Service, we are regarded as one of the best in the industry. Our travel experts are professionals with several years of experience and good knowledge on Visa regulations for various countries.
          </p>
          <div className="flex w-full mt-2 mb-8 -mx-2">
            <div className="mx-2 bg-white-500 rounded-full items-center justify-center flex p-2 shadow-md">
              <Facebook className="h-6 w-6" />
            </div>
            <div className="mx-2 bg-white-500 rounded-full items-center justify-center flex p-2 shadow-md">
              <Twitter className="h-6 w-6" />
            </div>
            <div className="mx-2 bg-white-500 rounded-full items-center justify-center flex p-2 shadow-md">
              <Instagram className="h-6 w-6" />
            </div>
          </div>
          {/* <p className="text-gray-400">©{new Date().getFullYear()} - LaslesVPN</p> */}
          {/* <p className="text-gray-400">Distributed by <a href="https://themewagon.com" target="_blank">ThemeWagon</a></p> */}
        </div>
        <div className="row-span-2 sm:col-span-2 sm:col-start-9 sm:col-end-11 flex flex-col">
          <p className="text-black-600 mb-4 font-medium text-lg">Product</p>
          <ul className="text-black-500 ">
            <li className="my-2 hover:text-orange-500 cursor-pointer transition-all">
              <a href="https://themewagon.com/themes/LaslesVPN-nextjs">Holidays Packages</a>{" "}
            </li>
            <li className="my-2 hover:text-orange-500 cursor-pointer transition-all">
              Visa Services
            </li>
            <li className="my-2 hover:text-orange-500 cursor-pointer transition-all">
              Hotel Booking
            </li>
            <li className="my-2 hover:text-orange-500 cursor-pointer transition-all">
              Travel Insurance
            </li>
            <li className="my-2 hover:text-orange-500 cursor-pointer transition-all">
              Forex
            </li>
            <li className="my-2 hover:text-orange-500 cursor-pointer transition-all">
              Cruise
            </li>
            <li className="my-2 hover:text-orange-500 cursor-pointer transition-all">
              Cabs
            </li>
            <li className="my-2 hover:text-orange-500 cursor-pointer transition-all">
              Holyland
            </li>
            <li className="my-2 hover:text-orange-500 cursor-pointer transition-all">
              Rail
            </li>
          </ul>
        </div>
        {/* <div className="row-span-2 sm:col-span-2 sm:col-start-9 sm:col-end-11 flex flex-col">
          <p className="text-black-600 mb-4 font-medium text-lg">Engage</p>
          <ul className="text-black-500">
            <li className="my-2 hover:text-orange-500 cursor-pointer transition-all">
              LaslesVPN ?{" "}
            </li>
            <li className="my-2 hover:text-orange-500 cursor-pointer transition-all">
              FAQ{" "}
            </li>
            <li className="my-2 hover:text-orange-500 cursor-pointer transition-all">
              Tutorials{" "}
            </li>
            <li className="my-2 hover:text-orange-500 cursor-pointer transition-all">
              About Us{" "}
            </li>
            <li className="my-2 hover:text-orange-500 cursor-pointer transition-all">
              Privacy Policy{" "}
            </li>
            <li className="my-2 hover:text-orange-500 cursor-pointer transition-all">
              Terms of Service{" "}
            </li>
          </ul>
        </div> */}
        <div className="row-span-2 sm:col-span-2 sm:col-start-11 sm:col-end-13 flex flex-col">
          <p className="text-black-600 mb-4 font-medium text-lg">About Us</p>
          <ul className="text-black-500">
            <li className="my-2 hover:text-orange-500 cursor-pointer transition-all">
              About Us{" "}
            </li>
            <li className="my-2 hover:text-orange-500 cursor-pointer transition-all">
              Privacy Policy{" "}
            </li>
            <li className="my-2 hover:text-orange-500 cursor-pointer transition-all">
              Terms and Conditions{" "}
            </li>
            <li className="my-2 hover:text-orange-500 cursor-pointer transition-all">
              Disclaimer{" "}
            </li>
            <li className="my-2 hover:text-orange-500 cursor-pointer transition-all">
              Security{" "}
            </li>
            <li className="my-2 hover:text-orange-500 cursor-pointer transition-all">
              Careers{" "}
            </li>
            <li className="my-2 hover:text-orange-500 cursor-pointer transition-all">
              Media{" "}
            </li>
            <li className="my-2 hover:text-orange-500 cursor-pointer transition-all">
              CSR Policy{" "}
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Footer;
