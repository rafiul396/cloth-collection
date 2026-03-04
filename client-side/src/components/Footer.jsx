import React from "react";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <div>
      <div className="flex flex-col sm:grid sm:grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm">
        <div>
          <img src={assets.logo} className="mb-5 w-32" alt="" />
          <p className="w-full md:w-2/3 text-gray-600">
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Assumenda
            est labore sequi inventore ut beatae atque fugit culpa saepe porro
            commodi repudiandae soluta, quo alias itaque dolores rem perferendis
            optio provident veritatis ad harum nisi reprehenderit. Suscipit odio
            id nulla blanditiis accusantium perspiciatis minima sed quidem ullam
            architecto, enim dolorum.
          </p>
        </div>

        <div>
          <p className="text-xl font-medium mb-5">COMPANY</p>
          <ul className="flex flex-col gap-1 text-gray-600">
            <li>Home</li>
            <li>About us</li>
            <li>Delivery</li>
            <li>Privacy policy</li>
          </ul>
        </div>

        <div>
          <p className="text-xl font-medium mb-5">GET IN TOUCH</p>
          <ul className="flex flex-col gap-1 text-gray-600">
            <li>+880 1888-899988</li>
            <li>contact@forever.com</li>
          </ul>
        </div>
      </div>

      <div>
        <hr className="text-gray-300" />
        <p className="pt-5 text-sm text-center">
          Copyright 2026@ forever.com - All Right Reserved.
        </p>
      </div>
    </div>
  );
};

export default Footer;
