import type { NextPage } from "next";
import React, { useState } from 'react';
import Head from "next/head";
import styles from "../components/careers/Careers.module.scss";
import JoinFamily from "../components/careers/JoinFamily.tsx";
import WorkWithUs from "../components/careers/WorkWithUs.tsx";
import OpenPositions from "../components/careers/OpenPositions.tsx";
import StarsCareer from "../components/careers/StarsCareer.tsx";
import Footer from "../components/shared/footer/Footer.tsx";
import Navigation from "../components/shared/nav/Navigation";
import Navigation_v2 from '../components/shared/nav/Navigation_v2';

const Careers: NextPage = () => {
	return (
	<>
		<Head>
			<title>Careers</title>
			<meta name="description" content="Desc goes here" />
			<link rel="icon" href="/favicon.ico" />
		</Head>
		<div className={styles.CareersPage}>
			<div className={styles['pos-absolute']}>
				<Navigation_v2 />
			</div>
			<WorkWithUs />
			<JoinFamily />
			<OpenPositions />
			<StarsCareer />
			<Footer />
		</div>
	</>
	);
};

export default Careers;