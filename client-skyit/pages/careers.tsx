import type { NextPage } from "next";
import React, { useState } from 'react';
import Head from "next/head";
import styles from "../components/imageCard/ImageCard.module.scss";
import JoinFamily from "../components/careers/JoinFamily.tsx";
import WorkWithUs from "../components/careers/WorkWithUs.tsx";
import OpenPositions from "../components/careers/OpenPositions.tsx";
import StarsCareer from "../components/careers/StarsCareer.tsx";
import Footer from "../components/shared/footer/Footer.tsx";


const Careers: NextPage = () => {
	return (
	<>
		<Head>
			<title>Careers</title>
			<meta name="description" content="Desc goes here" />
			<link rel="icon" href="/favicon.ico" />
		</Head>
		<body className={styles.CareersPage}>
			<WorkWithUs />
			<JoinFamily />
			<OpenPositions />
		</body>
		<StarsCareer />
	</>
	);
};

export default Careers;