// Offline fallback for the CMS (used when the API is unreachable). The live data is in PostgreSQL.
// Tenure 083/084: photos cropped from the official committee poster.
import binayak from "@/assets/tenure083084/binayak.jpg";
import yatra from "@/assets/tenure083084/yatra.jpg";
import abinash from "@/assets/tenure083084/abinash.jpg";
import samikshya from "@/assets/tenure083084/samikshya.jpg";
import aalok from "@/assets/tenure083084/aalok.jpg";
import gaurav from "@/assets/tenure083084/gaurav.jpg";
import kiran from "@/assets/tenure083084/kiran.jpg";
import mahesh from "@/assets/tenure083084/mahesh.jpg";
import kshitij from "@/assets/tenure083084/kshitij.jpg";
import sandip from "@/assets/tenure083084/sandip.jpg";
import aayush from "@/assets/tenure083084/aayush.jpg";
import amit from "@/assets/tenure083084/amit.jpg";
import diwash from "@/assets/tenure083084/diwash.jpg";
import sandeep from "@/assets/tenure083084/sandeep.jpg";
import sudin from "@/assets/tenure083084/sudin.jpg";

// Tenure 082/083
import Hridayadev from "@/assets/tenure082083/Hridayadev.png";
import Yatra82 from "@/assets/tenure082083/Yatra.jpg";
import Rupesh from "@/assets/tenure082083/Rupesh.jpg";
import Kishor from "@/assets/tenure082083/Kishor.jpg";
import Anup from "@/assets/tenure082083/Anup.jpg";
import Abhinash from "@/assets/tenure082083/Abhinash.jpg";
import Anish from "@/assets/tenure082083/Anish.jpg";
import Swikar from "@/assets/tenure082083/Swikar.jpg";
import Ankit from "@/assets/tenure082083/ankit.webp";
import Binayak82 from "@/assets/tenure082083/binayak.jpg";
import fallback from "@/assets/tenure082083/fallback.png";
import Nishan from "@/assets/tenure082083/nishjan.jpg";
import Prabidhi from "@/assets/tenure082083/prabidhi.jpg";
import Richa from "@/assets/tenure082083/richa.jpg";
import Sujan from "@/assets/tenure082083/sujan.jpeg";

const currentTenure = {
  label: "083/084",
  ad: "026/027",
  leaders: [
    { name: "Binayak Karki", role: "President", image: binayak },
    { name: "Yatra Niroula", role: "Vice President", image: yatra },
    { name: "Abinash Oli", role: "Secretary", image: abinash },
    { name: "Samikshya Mishra", role: "Treasurer", image: samikshya },
  ],
  executives: [
    { name: "Aalok Sapkota", image: aalok },
    { name: "Gaurav Choudhary", image: gaurav },
    { name: "Kiran Gajmer", image: kiran },
    { name: "Mahesh Bhattarai", image: mahesh },
    { name: "Kshitij Ban", image: kshitij },
    { name: "Sandip Bhattarai", image: sandip },
    { name: "Aayush Adhikari", image: aayush },
    { name: "Amit Shah", image: amit },
    { name: "Diwash Acharya", image: diwash },
    { name: "Sandeep Khatiwada", image: sandeep },
    { name: "Sudin Rijal", image: sudin },
  ].map((m) => ({ ...m, role: "Executive" })),
};

const pastTenure = {
  label: "082/083",
  ad: "025/026",
  members: [
    { name: "Hridayadev Dhungana", role: "President", image: Hridayadev, batch: "079" },
    { name: "Rupesh Bista", role: "Vice President", image: Rupesh, batch: "080" },
    { name: "Samisha Yonghang", role: "Secretary", image: fallback, batch: "079" },
    { name: "Binayak Karki", role: "Vice Secretary", image: Binayak82, batch: "080" },
    { name: "Yatra Niroula", role: "Treasurer", image: Yatra82, batch: "081" },
    { name: "Ankit Khanal", role: "Executive", image: Ankit, batch: "079" },
    { name: "Kishor Parajuli", role: "Executive", image: Kishor, batch: "079" },
    { name: "Nishan Gautam", role: "Executive", image: Nishan, batch: "079" },
    { name: "Prabidhi Pokharel", role: "Executive", image: Prabidhi, batch: "079" },
    { name: "Richa Adhikari", role: "Executive", image: Richa, batch: "079" },
    { name: "Sujan Puri", role: "Executive", image: Sujan, batch: "079" },
    { name: "Vishal Sharma", role: "Executive", image: fallback, batch: "079" },
    { name: "Aalok Sapkota", role: "Executive", image: fallback, batch: "080" },
    { name: "Anup Dhimal", role: "Executive", image: Anup, batch: "080" },
    { name: "Roshan Adhikari", role: "Executive", image: fallback, batch: "080" },
    { name: "Suvechchha Nepal", role: "Executive", image: fallback, batch: "080" },
    { name: "Abinash Oli", role: "Executive", image: Abhinash, batch: "081" },
    { name: "Anish Prasai", role: "Executive", image: Anish, batch: "081" },
    { name: "Swikar Poudyal", role: "Executive", image: Swikar, batch: "081" },
  ],
};

const archive = [
  {
    label: "080/081",
    ad: "023/024",
    members: [
      ["Bhaskar Rijal", "President", "077"],
      ["Dipesh Khatiwada", "Vice President", "076"],
      ["Pukar Bajgain", "Secretary", "077"],
      ["Abhishek Tiwari", "Secretary", "078"],
      ["Prabidhi Pokharel", "Treasurer", "079"],
      ["Alaka Dahal", "Executive", "077"],
      ["Rachana Shrestha", "Executive", "077"],
      ["Jigyasha Dahal", "Executive", "078"],
      ["Kobin Neupane", "Executive", "078"],
      ["Diksha Pradhan", "Executive", "078"],
      ["Yogen Shrestha", "Executive", "078"],
      ["Samrat Paudel", "Executive", "076"],
      ["Hridayadev Dhungana", "Executive", "079"],
      ["Aloj Oli", "Executive", "076"],
      ["Saugat Gautam", "Executive", "076"],
      ["Neeraj Gautam", "Executive", "079"],
      ["Samisha Yonghang", "Executive", "079"],
    ],
  },
  {
    label: "079/080",
    ad: "022/023",
    members: [
      ["Sandeep Acharya", "President", "076"],
      ["Bhaskar Rijal", "Vice President", "077"],
      ["Pukar Bajgain", "Secretary", "077"],
      ["Samrat Paudel", "Secretary", "076"],
      ["Jigyasha Dahal", "Treasurer", "078"],
      ["Ankita Gurung", "Executive", "077"],
      ["Abhishek Tiwari", "Executive", "078"],
      ["Srijana Kattel", "Executive", "078"],
      ["Dipesh Khatiwada", "Executive", "076"],
      ["Bishwa K. Poudel", "Executive", "077"],
      ["Kobin Neupane", "Executive", "078"],
      ["Alaka Dahal", "Executive", "077"],
      ["Rachana Shrestha", "Executive", "077"],
      ["Aloz Oli", "Executive", "076"],
      ["Saugat Gautam", "Executive", "076"],
    ],
  },
  {
    label: "078/079",
    ad: "021/022",
    members: [
      ["Nischal Budhathoki", "President", "075"],
      ["Utsav Ghimire", "Vice President", "075"],
      ["Sandeep Acharya", "Secretary", "076"],
      ["Alaka Dahal", "Treasurer", "077"],
      ["Bhaskar Rijal", "Executive", "077"],
      ["Urmila Rajbanshi", "Executive", "076"],
      ["Uttam Pradhan", "Executive", "076"],
      ["Madhuri Rajbanshi", "Executive", "077"],
      ["Konika Sitoula", "Executive", "075"],
      ["Dipesh Rajbanshi", "Executive", "075"],
      ["Bishwa K. Poudel", "Executive", "077"],
      ["Sushant Timalsina", "Executive", "075"],
      ["Samrat Paudel", "Executive", "076"],
      ["Udaya Ram Sharma", "Executive", "077"],
    ],
  },
];

// Same shape as GET /api/tenures.
export const fallbackTenures = [
  {
    ...currentTenure,
    is_current: true,
    members: [
      ...currentTenure.leaders.map((m) => ({ ...m, is_leader: true })),
      ...currentTenure.executives.map((m) => ({ ...m, is_leader: false })),
    ],
  },
  {
    ...pastTenure,
    is_current: false,
    members: pastTenure.members.map((m) => ({ ...m, image: m.image === fallback ? null : m.image, is_leader: m.role !== "Executive" })),
  },
  ...archive.map((t) => ({
    ...t,
    is_current: false,
    members: t.members.map(([name, role, batch]) => ({ name, role, batch, image: null, is_leader: role !== "Executive" })),
  })),
];
