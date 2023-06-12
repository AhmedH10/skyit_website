import type { NextPage } from "next";
import React, { useState } from 'react';
import Head from "next/head";
import styles from "../components/careers/Careers.module.scss";
import JoinFamily from "../components/careers/JoinFamily";
import WorkWithUs from "../components/careers/WorkWithUs";
import OpenPositions from "../components/careers/OpenPositions";
import StarsCareer from "../components/careers/StarsCareer";
import Footer from "../components/shared/footer/Footer";
// import Navigation from "../components/shared/nav/Navigation";
import Navigation from '../components/shared/nav/Navigation_v2';
import JoinNowBtn from "../../public/assets/SkyIT Button_Variant.png";
// import BannerBackground from "../public/assets/careers-banner-background.png";
import BannerBackground from "../public/assets/Dark_Neptune.png";
import BannerShape from "../public/assets/careers-banner-shape.svg";
import BannerButton from "../public/assets/Button-V2.svg";
import Image from 'next/image';
import Banner from "../components/shared/banner/CareerBanner"

const BannerContent = {
	background: BannerBackground,
	shape: BannerShape,
	title: "Come Work For Us",
	//button: BannerButton
};


const Careers: NextPage = () => {
	return (
		<>
			<Head>
				<title>Careers</title>
				<meta name="description" content="part-time and full-timecareers" />
				<link rel="icon" href="/favicon.ico" />
				<link rel="stylesheet" href="https://fonts.googleapis.com/css?family=Inter"/>
			</Head>
			<div className={styles.CareersPage}>
			<div className={styles["nav"]}>
          <Navigation />

        </div>
				<div style={{ color: "#FFFFFF" }}>
					<Banner {...BannerContent} />
				</div>
				{/* <JoinFamily /> */}
				<OpenPositions />
				{/* <StarsCareer /> */}
				<div className={styles['footer-in-front']}>
					<Footer />
				</div>
			</div>
		</>
	);
};

export default Careers;