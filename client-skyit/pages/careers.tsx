import type { NextPage } from "next";
import React, { useState } from 'react';
import Head from "next/head";
import styles from "../components/imageCard/ImageCard.module.scss";
import JoinFamily from "../components/careers/JoinFamily";
import WorkWithUs from "../components/careers/WorkWithUs";
import OpenPositions from "../components/careers/OpenPositions";

const Careers: NextPage = () => {
	return (
	<>
		<Head>
			<title>Careers</title>
			<meta name="description" content="Desc goes here" />
			<link rel="icon" href="/favicon.ico" />
		</Head>
		<div className={styles.CareersPage}>
			<WorkWithUs />
			<JoinFamily />
			<OpenPositions />
		</div>
	</>
	);
};

export default Careers;