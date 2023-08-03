import React from 'react';
import type { NextPage } from "next";
import Image from "next/image";
import Head from "next/head";
import styles from '../components/leadership/Leadership.module.css';
import Figure from '../components/leadership/Figure';
import planes from "../public/assets/airshow.png";
import rectangle from "../public/assets/rectangle.png";
import glow from "../public/assets/glow.png";
import glow_back from "../public/assets/glow1.png";
import glow_rep from "../public/assets/glow2.png";
import reverseGlow from "../public/assets/reverse_glow.png";
import Navigation_v2 from "../components/shared/nav/Navigation_v2";
import Footer from "../components/shared/footer/Footer";

const Leadership: NextPage = () => {
  const vip = ["Hiba Badran", "Shahab Seyedi", "Lydia Pelchat", "Kai Badran", "Loka Badran", "Ori Badran"];

  const people = [{
    imageUrl: "https://www.linkpicture.com/q/Group-524.png",
    altText: "CEO Hiba Badran Photo",
    name: "Hiba Badran",
    description: "Chairwoman",
  },
  {
    imageUrl: "https://www.linkpicture.com/q/Group-523_2.png",
    altText: "Shahab's Photo",
    name: "Shahab Seyedi",
    description: "Executive Director",
  },
  {
    imageUrl: "https://www.linkpicture.com/q/Group-521_1.png",
    altText: "Vice President Lydia Pelchat Photo",
    name: "Lydia Pelchat",
    description: "Vice President of Fleet Operations",
  },
  {
    imageUrl: "https://www.linkpicture.com/q/Group-522_1.png",
    altText: "Kai Badran Photo",
    name: "Kai Badran",
    description: "Aukai FleetGuru",
  },
  {
    imageUrl: "https://www.linkpicture.com/q/Group-525.png",
    altText: "Loka Badran Photo",
    name: "Loka Badran",
    description: "Lokomotive FleetGuru",
    }, {
        imageUrl: "https://www.linkpicture.com/q/Group-526.png",
        altText: "Ori Badran Photo",
        name: "Ori Badran",
        description: "Orion FleetGuru",
    }, {
        imageUrl: "https://www.linkpicture.com/q/Group-16_4.png",
        altText: "Ajay Gaddam",
        name: "Ajay Gaddam",
        description: "Fleet Analyst",
    },
    {
        imageUrl: "https://www.linkpicture.com/q/Group-17_3.png",
        altText: "Akhil Vailala",
        name: "Akhil Vailala",
        description: "Fleet Analyst",
    }, {
        imageUrl: "https://i.ibb.co/KDGXqZG/Group-82.png",
        altText: "Nhi Hoang" ,
        name: "Nhi Hoang" ,
        description: "Fleet Analyst",
    }, {
        imageUrl: "https://i.ibb.co/ftTC8VV/Group-126.png",
        altText: "Yolanda Guo" ,
        name: "Yolanda Guo" ,
        description: "Fleet Analyst",
    },{
        imageUrl: "https://i.ibb.co/48q7CTs/Group-118.png",
        altText: "Zexun Yao" ,
        name: "Zexun Yao" ,
        description: "Fleet Analyst",
    },{
        imageUrl: "https://www.linkpicture.com/q/Group-22.png",
        altText: "Bianca Rosser" ,
        name: "Bianca Rosser" ,
        description: "GHG Engineering",
    }, {
        imageUrl: "https://i.ibb.co/wSnY84C/Group-125-1.png",
        altText: "Thomas Pequegnot" ,
        name: "Thomas Pequegnot" ,
        description: "Researcher",
    }, {
        imageUrl: "https://i.ibb.co/0ZCn78D/Group-88.png",
        altText: "Runyi Ma" ,
        name: "Runyi Ma" ,
        description: "Project Coordinator Team Lead",
    }, {
        imageUrl: "https://www.linkpicture.com/q/Group-41.png",
        altText: "Ehtisham Ul Haq" ,
        name: "Ehtisham Ul Haq" ,
        description: "Project Coordinator",
    }, {
        imageUrl: "https://www.linkpicture.com/q/Group-70.png",
        altText: "Lauren Nelson" ,
        name: "Lauren Nelson" ,
        description: "Legal Assistant",
    }, {
        imageUrl: "https://i.ibb.co/DVW50xp/Group-80.png",
        altText: "Michail Popovits" ,
        name: "Michail Popovits" ,
        description: "Mechanical Engineer",
    }, {
        imageUrl: "https://www.linkpicture.com/q/Group-55.png",
        altText: "James Yan" ,
        name: "James Yan" ,
        description: "Senior Financial Risk Analyst",
    }, {
        imageUrl: "https://www.linkpicture.com/q/Group-40.png",
        altText: "Dylan Robson" ,
        name: "Dylan Robson" ,
        description: "Financial Risk Analyst",
    }, {
        imageUrl: "https://www.linkpicture.com/q/Group-42.png",
        altText: "Elisa Vinueza" ,
        name: "Elisa Vinueza" ,
        description: "Financial Risk Analyst",
    }, {
        imageUrl: "https://www.linkpicture.com/q/Group-23.png",
        altText: "Brian Zhao" ,
        name: "Brian Zhao" ,
        description: "Financial Risk Analyst",
    }, {
        imageUrl: "https://www.linkpicture.com/q/Group-59_1.png",
        altText: "Jessica Liu" ,
        name: "Jessica Liu" ,
        description: "Financial Risk Analyst",
    }, {
        imageUrl: "https://www.linkpicture.com/q/Group-61.png",
        altText: "Jinghan Sun" ,
        name: "Jinghan Sun" ,
        description: "Financial Risk Analyst",
    }, {
        imageUrl: "https://www.linkpicture.com/q/Group-64.png",
        altText: "Kelly Wang" ,
        name: "Kelly Wang" ,
        description: "Financial Risk Analyst",
    }, {
        imageUrl: "https://i.ibb.co/rM02V6M/Group-87.png",
        altText: "Renae Findlater" ,
        name: "Renae Findlater" ,
        description: "Financial Risk Analyst",
    }, {
        imageUrl: "https://i.ibb.co/z73zLx0/Group-106.png",
        altText: "Wanni Cao" ,
        name: "Wanni Cao" ,
        description: "Financial Risk Analyst",
    }, {
        imageUrl: "https://i.ibb.co/C1g6vhd/Group-108.png",
        altText: "Weilu Sun" ,
        name: "Weilu Sun" ,
        description: "Financial Risk Analyst",
    }, {
        imageUrl: "https://i.ibb.co/qB0T7Kz/Group-123.png",
        altText: "Zoe Cheng" ,
        name: "Zoe Cheng" ,
        description: "Financial Risk Analyst",
    }, {
        imageUrl: "https://www.linkpicture.com/q/Group-45.png",
        altText: "Frederico C Bianchi" ,
        name: "Frederico C Bianchi" ,
        description: "Finance_Risk Analyst",
    }, {
        imageUrl: "https://www.linkpicture.com/q/Group-30.png",
        altText: "Anna Ashery" ,
        name: "Anna Ashery" ,
        description: "Human Resources (Team Lead)",
    }, {
        imageUrl: "https://www.linkpicture.com/q/Group-13_3.png",
        altText: "Abril Rodriguez",
        name: "Abril Rodriguez",
        description: "Human Resources",
    }, {
        imageUrl: "https://www.linkpicture.com/q/Group-20_3.png",
        altText: "Amira Ziauddin",
        name: "Amira Ziauddin",
        description: "Human Resources",
    }, {
        imageUrl: "https://www.linkpicture.com/q/Group-21_1.png",
        altText: "Amy do",
        name: "Amy do",
        description: "Human Resources",
    }, {
        imageUrl: "https://www.linkpicture.com/q/Group-34.png",
        altText: "Chayla Pratt" ,
        name: "Chayla Pratt" ,
        description: "Human Resources",
    },{
        imageUrl: "https://www.linkpicture.com/q/Group-38_1.png",
        altText: "Dassajewt Perez" ,
        name: "Dassajewt Perez" ,
        description: "Human Resources Admin",
    },{
        imageUrl: "https://www.linkpicture.com/q/Group-78.png",
        altText: "Khushbu Patel" ,
        name: "Khushbu Patel" ,
        description: "Human Resources",
    },{
        imageUrl: "https://i.ibb.co/vkGrXMw/Group-95.png",
        altText: "Simone Labunsky" ,
        name: "Simone Labunsky" ,
        description: "Human Resources",
    },{
        imageUrl: "https://i.ibb.co/mX47T4z/Group-103.png",
        altText: "Tiffany Phan" ,
        name: "Tiffany Phan" ,
        description: "Human Resources",
    },{
        imageUrl: "https://i.ibb.co/rGCRBS3/Group-109.png",
        altText: "Will Stratton" ,
        name: "Will Stratton" ,
        description: "Human Resources",
    },{
        imageUrl: "https://i.ibb.co/s9q9vpV/Group-112.png",
        altText: "Yandi (Andy) Wu" ,
        name: "Yandi (Andy) Wu" ,
        description: "Human Resources",
    }, {
        imageUrl: "https://i.ibb.co/NKSKRfZ/Group-117.png",
        altText: "Yvonne Chiu" ,
        name: "Yvonne Chiu" ,
        description: "Human Resources Team Lead",
    }, {
        imageUrl: "https://i.ibb.co/SsZXxrJ/Group-93.png",
        altText: "Spencer Young " ,
        name: "Spencer Young" ,
        description: "Business Development",
    }, {
        imageUrl: "https://i.ibb.co/r4923CY/Group-92.png",
        altText: "Stephen Cho" ,
        name: "Stephen Cho" ,
        description: "Business Development",
    },{
        imageUrl: "https://www.linkpicture.com/q/Group-58.png",
        altText: "Jayden Huynh Vuong" ,
        name: "Jayden Huynh Vuong" ,
        description: "Business Development",
    },{
        imageUrl: "https://www.linkpicture.com/q/Group-68.png",
        altText: "Lalith Gali" ,
        name: "Lalith Gali" ,
        description: "Business Analyst",
    }, {
        imageUrl: "https://www.linkpicture.com/q/Group-69.png",
        altText: "Lan Nguyen" ,
        name: "Lan Nguyen" ,
        description: "Business Analyst",
    },{
        imageUrl: "https://i.ibb.co/BGCZKwv/Group-76.png",
        altText: "Matthew Lin" ,
        name: "Matthew Lin" ,
        description: "Business Development",
    }, {
        imageUrl: "https://i.ibb.co/vkZRvW0/Group-119.png",
        altText: "Zhiying Chen" ,
        name: "Zhiying Chen" ,
        description: "Business Development",
    }, {
        imageUrl: "https://www.linkpicture.com/q/Group-11_4.png",
        altText: "Aayush Koneripalli",
        name: "Aayush Koneripalli",
        description: "Business Development",
    }, {
        imageUrl: "https://i.ibb.co/71431Y0/Group-107.png",
        altText: "Wei-Hsuan (Mellie) Huang" ,
        name: "Wei-Hsuan (Mellie) Huang" ,
        description: "Business Analyst",
    }, {
        imageUrl: "https://i.ibb.co/wYN15yt/Group-110.png",
        altText: "William Grant" ,
        name: "William Grant" ,
        description: "Business Development",
    }, {
        imageUrl: "https://www.linkpicture.com/q/Group-12_1.png",
        altText: "Abdul Rahim Moinul Haque",
        name: "Abdul Rahim Moinul Haque",
        description: "Software Developer",
    },{
        imageUrl: "https://www.linkpicture.com/q/Group-129.png",
        altText: "Abrham Negash Gelan",
        name: "Abrham Negash Gelan",
        description: "Software Developer",
    },{
        imageUrl: "https://www.linkpicture.com/q/Untitled-1_12.png",
        altText: "Rizwan Ahmed" ,
        name: "Rizwan Ahmed" ,
        description: "Software Developer",
    }, 
    {
        imageUrl: "https://www.linkpicture.com/q/Group-14_5.png",
        altText: "Ahmed Hasan",
        name: "Ahmed Hasan",
        description: "Software Developer",
    }, {
        imageUrl: "https://www.linkpicture.com/q/Group-32.png",
        altText: "Andrew Cao",
        name: "Andrew Cao",
        description: "Software Developer",
    }, 
    {
        imageUrl: "https://www.linkpicture.com/q/Group-31.png",
        altText: "Andrew Huang" ,
        name: "Andrew Huang" ,
        description: "Software Developer",
    }, {
        imageUrl: "https://www.linkpicture.com/q/Group-27_1.png",
        altText: "Bartu Leylek" ,
        name: "Bartu Leylek" ,
        description: "Software Developer",
    },{
        imageUrl: "https://www.linkpicture.com/q/Group-124-1.png",
        altText: "Bonjun Koo" ,
        name: "Bonjun Koo" ,
        description: "Software Developer",
    }, {
        imageUrl: "https://www.linkpicture.com/q/Group-24_1.png",
        altText: "Briana Rajan" ,
        name: "Briana Rajan" ,
        description: "Software Developer",
    }, {
        imageUrl: "https://www.linkpicture.com/q/Group-25_1.png",
        altText: "Bryan Coello Leon" ,
        name: "Bryan Coello Leon" ,
        description: "Software Developer",
    }, {
        imageUrl: "https://www.linkpicture.com/q/Group-26_1.png",
        altText: "Caleb Sigmon" ,
        name: "Caleb Sigmon" ,
        description: "Software Developer",
    }, {
        imageUrl: "https://www.linkpicture.com/q/Group-36_2.png",
        altText: "Craig Wong" ,
        name: "Craig Wong" ,
        description: "Software Developer",
    }, {
        imageUrl: "https://www.linkpicture.com/q/Group-37_2.png",
        altText: "Daehyun Cho" ,
        name: "Daehyun Cho" ,
        description: "Software Developer",
    },{
        imageUrl: "https://www.linkpicture.com/q/Group-44.png",
        altText: "Eric Wang" ,
        name: "Eric Wang" ,
        description: "Software Developer",
    }, {
        imageUrl: "https://www.linkpicture.com/q/Group-46_1.png",
        altText: "Gail Hobbs" ,
        name: "Gail Hobbs" ,
        description: "Software Developer",
    },{
        imageUrl: "https://www.linkpicture.com/q/Group-47.png",
        altText: "Gary Wang" ,
        name: "Gary Wang" ,
        description: "Software Developer",
    },{
        imageUrl: "https://www.linkpicture.com/q/Group-48_1.png",
        altText: "Geralyn Chong" ,
        name: "Geralyn Chong" ,
        description: "Graphic Designer & Software Developer",
    }, {
        imageUrl: "https://www.linkpicture.com/q/Group-57.png",
        altText: "Jay Raval" ,
        name: "Jay Raval" ,
        description: "Software Developer",
    }, {
        imageUrl: "https://www.linkpicture.com/q/Group-60.png",
        altText: "Jiaqi Meng" ,
        name: "Jiaqi Meng" ,
        description: "Software Developer",
    },{
        imageUrl: "https://www.linkpicture.com/q/Group-65_1.png",
        altText: "Kevin Luo" ,
        name: "Kevin Luo" ,
        description: "Software Developer Team Lead",
    }, {
        imageUrl: "https://www.linkpicture.com/q/Group-67.png",
        altText: "Labib Bhuiyan" ,
        name: "Labib Bhuiyan" ,
        description: "Software Developer",
    }, {
        imageUrl: "https://i.ibb.co/NFvm4vs/Group-75.png",
        altText: "Matthew Iwane" ,
        name: "Matthew Iwane" ,
        description: "Software Developer",
    },{
        imageUrl: "https://i.ibb.co/kH4DZnK/Group-79.png",
        altText: "Michael Vanunu" ,
        name: "Michael Vanunu" ,
        description: "Software Developer",
    }, {
        imageUrl: "https://i.ibb.co/nLtMhgx/Group-81.png",
        altText: "Nathaniel Swartz" ,
        name: "Nathaniel Swartz" ,
        description: "Software Developer",
    },{
        imageUrl: "https://i.ibb.co/Y2bZhMg/Group-84.png",
        altText: "Pranav Rao" ,
        name: "Pranav Rao" ,
        description: "Software Developer",
    },{
        imageUrl: "https://i.ibb.co/bN7v01p/Group-86.png",
        altText: "Raymond Plassio" ,
        name: "Raymond Plassio" ,
        description: "Software Developer Team Lead",
    },{
        imageUrl: "https://i.ibb.co/bWtfCdX/Group-98.png",
        altText: "Sebastian Lopez" ,
        name: "Sebastian Lopez" ,
        description: "Software Developer",
    }, {
        imageUrl: "https://i.ibb.co/SPTPtH4/Group-97.png",
        altText: "Seongin Cho" ,
        name: "Seongin Cho" ,
        description: "Software Developer",
    }, {
        imageUrl: "https://i.ibb.co/HzG9SzD/Group-96.png",
        altText: "Shrey Kumar" ,
        name: "Shrey Kumar" ,
        description: "Software Developer",
    }, {
        imageUrl: "https://i.ibb.co/CH9Fh8r/Group-91.png",
        altText: "Sungbin Kim" ,
        name: "Sungbin Kim" ,
        description: "Software Developer",
    }, {
        imageUrl: "https://i.ibb.co/bmk9MDR/Group-90.png",
        altText: "Syed Ali" ,
        name: "Syed Ali" ,
        description: "Software Developer",
    },{
        imageUrl: "https://i.ibb.co/tYrJFv1/Group-100.png",
        altText: "Tatyana Ruskevich" ,
        name: "Tatyana Ruskevich" ,
        description: "Software Developer",
    },{
        imageUrl: "https://i.ibb.co/mbSSfKt/Group-111.png",
        altText: "Xuedan Zou" ,
        name: "Xuedan Zou" ,
        description: "Software Developer",
    },  {
        imageUrl: "https://i.ibb.co/WVZ0hjk/Group-113.png",
        altText: "Yash Patki" ,
        name: "Yash Patki" ,
        description: "Software Developer",
    }, {
        imageUrl: "https://i.ibb.co/hXwkZb7/Group-115.png",
        altText: "Yuanyuan Wang" ,
        name: "Yuanyuan Wang" ,
        description: "Software Developer",
    }, 
    {
        imageUrl: "https://i.ibb.co/BsCZ3Mz/Group-121.png",
        altText: "Ziye Xie" ,
        name: "Ziye Xie" ,
        description: "Software Developer",
    },
    {
        imageUrl: "https://www.linkpicture.com/q/Group-15_4.png",
        altText: "Aisha Abdur Rahim",
        name: "Aisha Abdur Rahim",
        description: "Mobile App Developer (Team Lead)",
    },  {
        imageUrl: "https://www.linkpicture.com/q/Group-54.png",
        altText: "Jacob Parker" ,
        name: "Jacob Parker" ,
        description: "Mobile App Developer",
    }, {
        imageUrl: "https://i.ibb.co/DCSwHYL/Group-114.png",
        altText: "Yiran Wan" ,
        name: "Yiran Wan" ,
        description: "Mobile App Developer",
    }, {
        imageUrl: "https://i.ibb.co/mb9b6L0/Group-116.png",
        altText: "Yuxin Ding" ,
        name: "Yuxin Ding" ,
        description: "Mobile App Developer",
    }, {
        imageUrl: "https://www.linkpicture.com/q/Group-128_1.png",
        altText: "Zhexuan (Hugo) Yin" ,
        name: "Zhexuan (Hugo) Yin" ,
        description: "Mobile App Developer",
    }, {
        imageUrl: "https://i.ibb.co/k6fvVGs/Group-120.png",
        altText: "Zhuoran Yang" ,
        name: "Zhuoran Yang" ,
        description: "Mobile App Developer",
    }, {
        imageUrl: "https://i.ibb.co/SxP6m92/Group-122.png",
        altText: "Ziyu Lu" ,
        name: "Ziyu Lu" ,
        description: "Mobile App Developer",
    },{
        imageUrl: "https://i.ibb.co/T2y5tnj/Group-77.png",
        altText: "Megha Sudhakaran Nair" ,
        name: "Megha Sudhakaran Nair" ,
        description: "Mobile App Developer",
    },{
        imageUrl: "https://www.linkpicture.com/q/Group-56.png",
        altText: "Jason Hu" ,
        name: "Jason Hu" ,
        description: "Mobile App Developer",
    }, {
        imageUrl: "https://www.linkpicture.com/q/Group-51.png",
        altText: "Harshil Gupta" ,
        name: "Harshil Gupta" ,
        description: "Mobile App Developer",
    }, {
        imageUrl: "https://www.linkpicture.com/q/Group-127_1.png",
        altText: "Chentao Wei" ,
        name: "Chentao Wei" ,
        description: "Mobile App Developer",
    },{
        imageUrl: "https://www.linkpicture.com/q/Group-29_2.png",
        altText: "Ayesha Johnson" ,
        name: "Ayesha Johnson" ,
        description: "Proposal Specialist (Team Lead)",
    },
    {
        imageUrl: "https://www.linkpicture.com/q/Group-18_1.png",
        altText: "Alessandro Mattioli",
        name: "Alessandro Mattioli",
        description: "Proposal Specialist",
    },{
        imageUrl: "https://i.ibb.co/VCr9hX4/Group-85.png",
        altText: "Rashid Parker" ,
        name: "Rashid Parker" ,
        description: "Proposal Specialist",
    },{
        imageUrl: "https://www.linkpicture.com/q/Group-52_1.png",
        altText: "Hiran Nanayakka" ,
        name: "Hiran Nanayakka" ,
        description: "Proposal Specialist",
    },  {
        imageUrl: "https://www.linkpicture.com/q/Group-39.png",
        altText: "Destini Beckham" ,
        name: "Destini Beckham" ,
        description: "Proposal Specialist",
    }, {
        imageUrl: "https://www.linkpicture.com/q/Group-43.png",
        altText: "Emma Doering" ,
        name: "Emma Doering" ,
        description: "Proposal Specialist",
    },  {
        imageUrl: "https://www.linkpicture.com/q/Group-50_4.png",
        altText: "Hannah Helm" ,
        name: "Hannah Helm" ,
        description: "Proposal Specialist",
    },  {
        imageUrl: "https://www.linkpicture.com/q/Group-53.png",
        altText: "Hunter Kolsmith" ,
        name: "Hunter Kolsmith" ,
        description: "Proposal Specialist",
    },{
        imageUrl: "https://i.ibb.co/99BHwgT/Group-101.png",
        altText: "Thao Vy Nguyen" ,
        name: "Thao Vy Nguyen" ,
        description: "Proposal Specialist",
    }, 
    {
        imageUrl: "https://www.linkpicture.com/q/Group-19_2.png",
        altText: "Alex Choy",
        name: "Alex Choy",
        description: "Graphic Designer",
    },{
        imageUrl: "https://i.ibb.co/KyZ0Ctr/Group-102.png",
        altText: "Tianyue (Tia) Yi" ,
        name: "Tianyue (Tia) Yi" ,
        description: "Graphic Designer",
    }, {
        imageUrl: "https://www.linkpicture.com/q/Group-104.png",
        altText: "Vera Qiu" ,
        name: "Vera Qiu" ,
        description: "Graphic Designer",
    }, {
        imageUrl: "https://i.ibb.co/HYbWFMQ/Group-105.png",
        altText: "Vinuthna Akurati" ,
        name: "Vinuthna Akurati" ,
        description: "Graphic Designer (Team Lead)",
    },{
        imageUrl: "https://www.linkpicture.com/q/Group-33_1.png",
        altText: "Charinthip Tangyangyuen" ,
        name: "Charinthip Tangyangyuen" ,
        description: "Graphic Designer",
    }, {
        imageUrl: "https://www.linkpicture.com/q/Group-35_1.png",
        altText: "Chole Virdi" ,
        name: "Chole Virdi" ,
        description: "Graphic Designer",
    },{
        imageUrl: "https://www.linkpicture.com/q/Group-49.png",
        altText: "Hannah Choi" ,
        name: "Hannah Choi" ,
        description: "Graphic Designer",
    },{
        imageUrl: "https://www.linkpicture.com/q/Group-63.png",
        altText: "Julie Phan" ,
        name: "Julie Phan" ,
        description: "Graphic Designer",
    }, {
        imageUrl: "https://i.ibb.co/wyZL7VW/Group-71.png",
        altText: "Lillian  Gabrelian" ,
        name: "Lillian  Gabrelian" ,
        description: "Graphic Designer",
    },{
        imageUrl: "https://i.ibb.co/ZBKBKsg/Group-73.png",
        altText: "Mahika Nagarkar" ,
        name: "Mahika Nagarka" ,
        description: "Graphic Designer",
    }, {
        imageUrl: "https://i.ibb.co/BGxTrDx/Group-74.png",
        altText: "Marisol Park" ,
        name: "Marisol Park" ,
        description: "Graphic Designer",
    },  {
        imageUrl: "https://i.ibb.co/Yk4fpXq/Group-83.png",
        altText: "Pallavi Chandanala" ,
        name: "Pallavi Chandanala" ,
        description: "Graphic Designer",
    },{
        imageUrl: "https://i.ibb.co/Gdx33sw/Group-94.png",
        altText: "Sneha Yalavarti" ,
        name: "Sneha Yalavarti" ,
        description: "Graphic Designer",
    }, {
        imageUrl: "https://i.ibb.co/cbJYfGq/Group-89.png",
        altText: "Tationna Velez" ,
        name: "Tationna Velez" ,
        description: "Graphic Designer (Team Lead)",
    },{
        imageUrl: "https://www.linkpicture.com/q/Group-62.png",
        altText: "John Fallon" ,
        name: "John Fallon" ,
        description: "Graphic Designer",
    }, {
        imageUrl: "https://i.ibb.co/0rRdYvb/Group-72.png",
        altText: "Luis  Jimenez" ,
        name: "Luis Jimenez" ,
        description: "Graphic Designer",
    }, 
    {
        imageUrl: "https://www.linkpicture.com/q/Group-28_3.png",
        altText: "Benjamin Mirsky" ,
        name: "Benjamin Mirsky" ,
        description: "Digital Marketing Specialist",
    },{
        imageUrl: "https://i.ibb.co/qjc64pR/Group-99.png",
        altText: "Safae Zmarou" ,
        name: "Safae Zmarou" ,
        description: "Digital Marketing Specialist (Team Lead)",
    }, 
    ];

  return (
    <>
      <Head>
        <title>Leadership</title>
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://rsms.me/"/>
        <link rel="stylesheet" href="https://rsms.me/inter/inter.css"/>
      </Head>
      <div className={styles.body}>
        <div className={styles.nav}>
          <Navigation_v2/>
        </div>
        {/*upper-half part of leadership page*/}
        <div className={styles["top-container"]}>
          <div className={styles["plane-div"]} >
            <Image alt="image" src={planes}></Image>
          </div>
          <div className={styles["info-div"]}>
            <h1 className={styles["title"]}>
              About SkyIT Leadership
            </h1>
            <p className={styles["text"]}>
            We nurture inner leaders and cultivate an ego-free leadership culture where everyone&apos;s voice is valued equally. Our collaborative, innovative, and motivational approach empowers our team to solve problems with creativity and passion, guided by a solution-oriented mindset. We believe in mentoring and developing our team members to lead toward a brighter and more sustainable future for our beautiful planet.
            </p>
          </div>
          <div className={styles["curve1"]} style={{marginTop: "-50%"}}>
            <Image sizes="100vw" alt="image" src={glow_rep} />
          </div>
        </div>

        {/*lower-half part of leadership page*/}
        <div className={styles['lowerHalf']} style={{marginTop: "-45%"}}>
          <h1 className={styles.textCenter}>Meet the Team</h1>
            <div className={styles["curve2"]} style={{marginTop: "-30%"}}>
              <Image sizes="100vw" alt="image" src={glow_back} />
            </div>
            <div className={styles.row} style={{marginTop: '-50%'}}>
              {people.map((person, index) => {
                    return <Figure key={index} {...person} />
              })}
            </div>
            <div className={styles["curve3"]} style={{marginTop: '-20%', marginBottom: '-35%'}}>
              <Image sizes='100vw' alt="A Glowing Image" src={glow} />
            </div>
        </div>
        <div className={styles['footer']}>
          <Footer />
        </div>
      </div>
    </>
  );
};

export default Leadership;