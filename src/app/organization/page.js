"use client";

import Link from "next/link";
import Image from "next/image";
import Hridayadev from "./../../assets/tenure082083/Hridayadev.png";
import Yatra from "./../../assets/tenure082083/Yatra.jpg";
import Rupesh from "./../../assets/tenure082083/Rupesh.jpg";
import Kishor from "./../../assets/tenure082083/Kishor.jpg";
import Anup from "./../../assets/tenure082083/Anup.jpg";
import Abhinash from "./../../assets/tenure082083/Abhinash.jpg";
import Anish from "./../../assets/tenure082083/Anish.jpg";
import Swikar from "./../../assets/tenure082083/Swikar.jpg";
import Ankit from "./../../assets/tenure082083/ankit.webp";
import Binayak from "./../../assets/tenure082083/binayak.jpg";
import fallback from "./../../assets/tenure082083/fallback.png";
import Nishan from "./../../assets/tenure082083/nishjan.jpg";
import Prabidhi from "./../../assets/tenure082083/prabidhi.jpg";
import Richa from "./../../assets/tenure082083/richa.jpg";
import Sujan from "./../../assets/tenure082083/sujan.jpeg";

import { useState } from "react";

export default function Page() {
  const team = [
    // {
    //   id: 1,
    //   name: "Hridaya Dev Dhungana",
    //   designation: "President",
    //   image: Hridayadev,
    //   batch: "079",
    //   email: "hridayadev.dhungana@gmail.com",
    //   phone: "9814914027",
    // },
    {
      id: 2,
      name: "Rupesh Bista",
      designation: "Vice President",
      image: Rupesh,
      batch: "080",
      email: "rupeshbista373@gmail.com",
      phone: "9819077260",
    },
    {
      id: 3,
      name: "Samisha Yonghang",
      designation: "Secretary",
      image: fallback,  
      batch: "079",
      email: "samishayonghang@gmail.com",
      phone: "9767771434",
    },
    {
      id: 4,
      name: "Binayak Karki",
      designation: "Vice Secretary",
      image: Binayak,
      batch: "080",
      email: "binayak.csitmmc@gmail.com",
      phone: "9746861925",
    },
    {
      id: 5,
      name: "Yatra Niroula",
      designation: "Treasurer",
      image: Yatra,
      batch: "081",
      email: "yatraniiroula07@gmail.com",
      phone: "9746879490",
    },
    {
      id: 6,
      name: "Ankit Khanal",
      designation: "Executive Member",
      image: Ankit,
      batch: "079",
      email: "akhanal749@gmail.com",
      phone: "9825972663",
    },
    {
      id: 7,
      name: "Kishor Parajuli",
      designation: "Executive Member",
      image: Kishor,
      batch: "079",
      email: "kishorparajuli205@gmail.com",
      phone: "9813280319",
    },
    {
      id: 8,
      name: "Nishan Gautam",
      designation: "Executive Member",
      image: Nishan,
      batch: "079",
      email: "nxhettry2003@gmail.com",
      phone: "9746879862",
    },
    {
      id: 9,
      name: "Prabidhi Pokharel",
      designation: "Executive Member",
      image: Prabidhi,
      batch: "079",
      email: "aatrayaprabidhi@gmail.com",
      phone: "9844839710",
    },
    {
      id: 10,
      name: "Richa Adhikari",
      designation: "Executive Member",
      image: Richa,
      batch: "079",
      email: "richaadhikari452@gmail.com",
      phone: "9826931187",
    },
    {
      id: 11,
      name: "Sujan Puri",
      designation: "Executive Member",
      image: Sujan,
      batch: "079",
      email: "sujanpuri9800@gmail.com",
      phone: "9800978101",
    },
    {
      id: 12,
      name: "Vishal Sharma",
      designation: "Executive Member",
      image: fallback,
      batch: "079",
      email: "shavirs404@gmail.com",
      phone: "9807976751",
    },
    {
      id: 13,
      name: "Aalok Sapkota",
      designation: "Executive Member",
      image: fallback,
      batch: "080",
      email: "aaloksapkota1592@gmail.com",
      phone: "9801441582",
    },
    {
      id: 14,
      name: "Anup Dhimal",
      designation: "Executive Member",
      image: Anup,
      batch: "080",
      email: "anupdhimal1432@gmail.com",
      phone: "9805165371",
    },
    {
      id: 15,
      name: "Roshan Adhikari",
      designation: "Executive Member",
      image: fallback,
      batch: "080",
      email: "adhikariroshun@gmail.com",
      phone: "974-863189",
    },
    {
      id: 16,
      name: "Suvechchha Nepal",
      designation: "Executive Member",
      image: fallback,
      batch: "080",
      email: "subeyy77@gmail.com",
      phone: "9702468284",
    },
    {
      id: 17,
      name: "Abinash Oli",
      designation: "Executive Member",
      image: Abhinash,
      batch: "081",
      email: "abinasholi09@gmail.com",
      phone: "9763524822",
    },
    {
      id: 18,
      name: "Anish Prasai",
      designation: "Executive Member",
      image: Anish,
      batch: "081",
      email: "prasaidavid64@gmail.com",
      phone: "9746225425",
    },
    {
      id: 19,
      name: "Swikar Poudyal",
      designation: "Executive Member",
      image: Swikar,
      batch: "081",
      email: "sweekarpoudyal@gmail.com",
      phone: "9701667087",
    },
  ];

  const tenure080081 = [
    {
      id: 1,
      name: "Bhaskar Rijal",
      designation: "President",
      batch: "077",
    },
    {
      id: 2,
      name: "Dipesh Khatiwada",
      designation: "Vice President",
      batch: "076",
    },
    {
      id: 3,
      name: "Pukar Bajgain",
      designation: "Secretary",
      batch: "077",
    },
    {
      id: 4,
      name: "Abhishek Tiwari",
      designation: "Secretary",
      batch: "078",
    },
    {
      id: 5,
      name: "Prabidhi Pokharel",
      designation: "Treasurer",
      batch: "079",
    },
    {
      id: 6,
      name: "Alaka Dahal",
      designation: "Executive",
      batch: "077",
    },
    {
      id: 7,
      name: "Rachana Shrestha",
      designation: "Executive",
      batch: "077",
    },
    {
      id: 8,
      name: "Jigyasha Dahal",
      designation: "Executive",
      batch: "078",
    },
    {
      id: 9,
      name: "Kobin Neupane",
      designation: "Executive",
      batch: "078",
    },
    {
      id: 10,
      name: "Diksha Pradhan",
      designation: "Executive",
      batch: "078",
    },
    {
      id: 11,
      name: "Yogen Shrestha",
      designation: "Executive",
      batch: "078",
    },
    {
      id: 12,
      name: "Samrat Paudel",
      designation: "Executive",
      batch: "076",
    },
    {
      id: 13,
      name: "Hridayadev Dhungana",
      designation: "Executive",
      batch: "079",
    },
    {
      id: 14,
      name: "Aloj Oli",
      designation: "Executive",
      batch: "076",
    },
    {
      id: 15,
      name: "Saugat Gautam",
      designation: "Executive",
      batch: "076",
    },
    {
      id: 16,
      name: "Neeraj Gautam",
      designation: "Executive",
      batch: "079",
    },
    {
      id: 17,
      name: "Samisha Yonghang",
      designation: "Executive",
      batch: "079",
    },
  ];

  const tenure079080 = [
    {
      id: 1,
      name: "Sandeep Acharya",
      designation: "President",
      batch: "076",
    },
    {
      id: 2,
      name: "Bhaskar Rijal",
      designation: "Vice President",
      batch: "077",
    },
    {
      id: 3,
      name: "Pukar Bajgain",
      designation: "Secretary",
      batch: "077",
    },
    {
      id: 4,
      name: "Samrat Paudel",
      designation: "Secretary",
      batch: "076",
    },
    {
      id: 5,
      name: "Jigyasha Dahal",
      designation: "Treasurer",
      batch: "078",
    },
    {
      id: 6,
      name: "Ankita Gurung",
      designation: "Executive",
      batch: "077",
    },
    {
      id: 7,
      name: "Abhishek Tiwari",
      designation: "Executive",
      batch: "078",
    },
    {
      id: 8,
      name: "Srijana Kattel",
      designation: "Executive",
      batch: "078",
    },
    {
      id: 9,
      name: "Dipesh Khatiwada",
      designation: "Executive",
      batch: "076",
    },
    {
      id: 10,
      name: "Bishwa K. Poudel",
      designation: "Executive",
      batch: "077",
    },
    {
      id: 11,
      name: "Kobin Neupane",
      designation: "Executive",
      batch: "078",
    },
    {
      id: 12,
      name: "Alaka Dahal",
      designation: "Executive",
      batch: "077",
    },
    {
      id: 13,
      name: "Rachana Shrestha",
      designation: "Executive",
      batch: "077",
    },
    {
      id: 14,
      name: "Aloz Oli",
      designation: "Executive",
      batch: "076",
    },
    {
      id: 15,
      name: "Saugat Gautam",
      designation: "Executive",
      batch: "076",
    },
  ];

  const tenure078079 = [
    {
      id: 1,
      name: "Nischal Budhathoki",
      designation: "President",
      batch: "075",
    },
    {
      id: 2,
      name: "Utsav Ghimire",
      designation: "Vice President",
      batch: "075",
    },
    {
      id: 3,
      name: "Sandeep Acharya",
      designation: "Secretary",
      batch: "076",
    },
    {
      id: 4,
      name: "Alaka Dahal",
      designation: "Treasurer",
      batch: "077",
    },
    {
      id: 5,
      name: "Bhaskar Rijal",
      designation: "Executive",
      batch: "077",
    },
    {
      id: 6,
      name: "Urmila Rajbanshi",
      designation: "Executive",
      batch: "076",
    },
    {
      id: 7,
      name: "Uttam Pradhan",
      designation: "Executive",
      batch: "076",
    },
    {
      id: 8,
      name: "Madhuri Rajbanshi",
      designation: "Executive",
      batch: "077",
    },
    {
      id: 9,
      name: "Konika Sitoula",
      designation: "Executive",
      batch: "075",
    },
    {
      id: 10,
      name: "Dipesh Rajbanshi",
      designation: "Executive",
      batch: "075",
    },
    {
      id: 11,
      name: "Bishwa K. Poudel",
      designation: "Executive",
      batch: "077",
    },
    {
      id: 12,
      name: "Sushant Timalsina",
      designation: "Executive",
      batch: "075",
    },
    {
      id: 13,
      name: "Samrat Paudel",
      designation: "Executive",
      batch: "076",
    },
    {
      id: 14,
      name: "Udaya Ram Sharma",
      designation: "Executive",
      batch: "077",
    },
  ];

  return (
    <>
      <div className="flex flex-col max-w-screen-xl mx-auto ">
        <nav className="flex mt-4" aria-label="Breadcrumb">
          <ol className="inline-flex items-center space-x-1 md:space-x-3">
            <li className="inline-flex items-center">
              <Link
                href="/"
                className="inline-flex items-center text-sm font-medium text-gray-700 hover:text-primary"
              >
                <svg
                  className="w-3 h-3 mr-2.5"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="m19.707 9.293-2-2-7-7a1 1 0 0 0-1.414 0l-7 7-2 2a1 1 0 0 0 1.414 1.414L2 10.414V18a2 2 0 0 0 2 2h3a1 1 0 0 0 1-1v-4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v4a1 1 0 0 0 1 1h3a2 2 0 0 0 2-2v-7.586l.293.293a1 1 0 0 0 1.414-1.414Z" />
                </svg>
                Home
              </Link>
            </li>
            <li>
              <div className="flex items-center">
                <svg
                  className="w-3 h-3 mx-1 text-gray-400"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 6 10"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="m1 9 4-4-4-4"
                  />
                </svg>
                <Link
                  href="/organization"
                  className="ml-1 text-sm font-medium text-gray-700 hover:text-primary md:ml-2"
                >
                  Organization
                </Link>
              </div>
            </li>
          </ol>
        </nav>
        {/* <h2 className="my-16 text-3xl font-bold leading-none tracking-tight text-gray-900 uppercase font-oswald md:text-4xl">
                    <span className="text-primary"> Organization</span>
                </h2> */}

        <div className="flex flex-col justify-center w-full mb-16">
          <h2 className="my-16 text-3xl font-bold leading-none tracking-tight text-gray-900 uppercase font-oswald md:text-3xl">
            <span className="text-primary">
              Executive Committee 082/083 (025/026)
            </span>
          </h2>
          {/* <Image src={Current} alt="MMC Logo" width={1000} height={1000} placeholder="blur" className="w-auto h-auto rounded-lg" /> */}
          <div className="flex flex-col p-4 mb-5 border rounded-lg">
            <Image
              src={Hridayadev}
              alt={"Hridayadev Dhungana"}
              width={100}
              height={100}
              className="object-cover w-32 h-32 mx-auto mb-4 rounded-full"
            />
            <div className="text-center">
              <h2 className="mb-2 text-lg font-bold text-gray-900 capitalize">
                {"Hridayadev Dhungana"}
              </h2>
              <p className="mb-2 text-sm text-gray-600">President</p>
              <p className="mb-2 text-sm text-gray-600">Batch 079</p>
              <p>
                <a
                  href={`mailto:mail@bhaskarrijal.me`}
                  className="mb-2 text-sm text-gray-600 underline hover:text-primary"
                >
                  hridayadev.dhungana@gmail.com
                </a>
              </p>
              <p>
                <a
                  href={`tel:9862775192`}
                  className="mb-2 text-sm text-gray-600 underline hover:text-primary"
                >
                  9814914027
                </a>
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {team.map((member) => (
              <>
                <div className="flex flex-col p-4 border rounded-lg">
                  <Image
                    src={member.image}
                    alt={member.name}
                    width={100}
                    height={100}
                    className="object-cover w-32 h-32 mx-auto mb-4 rounded-full"
                  />
                  <div className="text-center">
                    <h2 className="mb-2 text-lg font-bold text-gray-900 capitalize">
                      {member.name}
                    </h2>
                    <p className="mb-2 text-sm text-gray-600">
                      {member.designation}
                    </p>
                    <p className="mb-2 text-sm text-gray-600">
                      Batch {member.batch}
                    </p>
                    <p>
                      <a
                        href={`mailto:${member.email}`}
                        className="mb-2 text-sm text-gray-600 underline hover:text-primary"
                      >
                        {member.email}
                      </a>
                    </p>
                    <p>
                      <a
                        href={`tel:${member.phone}`}
                        className="mb-2 text-sm text-gray-600 underline hover:text-primary"
                      >
                        {member.phone}
                      </a>
                    </p>
                  </div>
                </div>
              </>
            ))}
          </div>
        </div>
        <Tenure committee={tenure080081} tenure="080/081 (023/024)" />
        <Tenure committee={tenure079080} tenure="079/080 (022/023)" />
        <Tenure committee={tenure078079} tenure="078/079 (021/022)" />
      </div>
    </>
  );
}

const Tenure = ({ committee, tenure }) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="relative mb-16 overflow-x-auto border">
        <div
          className="flex items-center justify-between gap-1 p-5 text-xl cursor-pointer font-karma text-primary"
          onClick={() => setOpen(!open)}
        >
          <h3 className="mt-1 text-lg uppercase hover:underline font-oswald">
            Tenure {tenure}
          </h3>
          <div>
            {open === true ? (
              <i className="bi bi-chevron-up"></i>
            ) : (
              <i className="bi bi-chevron-down"></i>
            )}
          </div>
        </div>
        {open === true && (
          <table className="w-full text-sm text-left text-gray-500 ">
            <thead className="text-sm text-gray-700 uppercase border-t font-karma bg-gray-50 ">
              <th scope="col" className="py-3 px-6 w-[10%]">
                #
              </th>
              <th scope="col" className="py-3 px-6 w-[30%]">
                Name
              </th>
              <th scope="col" className="py-3 px-6 w-[20%]">
                Batch
              </th>
              <th scope="col" className="py-3 px-6 w-[30%]">
                Designation
              </th>
            </thead>
            <tbody>
              {committee.map((item, index) => {
                return (
                  <>
                    <tr className="text-black bg-white border-t font-karma">
                      <td
                        scope="row"
                        className="px-6 py-4 font-medium whitespace-nowrap "
                      >
                        {item.id}
                      </td>
                      <td
                        scope="row"
                        className="px-6 py-4 font-medium whitespace-nowrap "
                      >
                        {item.name === "" ? "-" : item.name}
                      </td>
                      <td
                        scope="row"
                        className="px-6 py-4 font-medium whitespace-nowrap "
                      >
                        {item.batch}
                      </td>
                      <td className="px-6 py-4">
                        {item.designation === "" ? "-" : item.designation}
                      </td>
                    </tr>
                  </>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
};
