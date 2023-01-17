import type { NextPage } from "next";
import React, { useState } from 'react';
import Head from "next/head";
import CareerCard from "../components/CareerCard.tsx";
import CareerPopUp from "../components/CareerPopUp.tsx";
import styles from "../components/imageCard/ImageCard.module.scss";
import OriPic from "../public/assets/Ori-Badran.png";
import MoonPic from "../public/assets/moon.png";
import Image from 'next/image';


const Careers: NextPage = () => {
	//add onclick event for job popup
	/*
	JobTitle: , 
	JobDescript: , 
	DayInLife: ,
	LookingFor: , 
	JobType: , 
	Compensation: , 
	Location: 
	*/
	
	let IT = [{
		JobTitle: "Backend Developer", 
		JobDescript: `Gather design requirements from user stories and client feedback. Integrate database requirements 
		              and multiple integrations into the backend. Determine database schemas that meet given requirements. Maintain 
					  active and open communication among all departments to ensure that activities are meeting quality requirements and 
					  performance. Adhere to best practices, proper coding techniques, and collection of documents. Offer creative and efficient 
					  solutions to challenges that arise on existing or new projects.`, 
		DayInLife: `Architect, design, and implement scalable, secure, highly available, backend services. Manage DevOps with code reviews and 
		            quality for internal and external teams. Design, develop, document, and maintain APIs serving a full suite of digital products/apps. 
					Monitor and support our infrastructure systems (cloud services, databases, applications). Developing additional functionality of the 
					MH IoT services. Responsible for Pull Request review and participation.`,
		LookingFor: `BSc in Computer Science or equivalent. Experience in Git, C#, Python, Net Core Framework. Can work efficiently 
					 independently or with a team under strict deadlines. Excellent communication, collaborative, problem-solving, and 
					 organizational skills.`, 
		JobType: "Full time/ Part time", 
		Compensation: "Discussed during the interview", 
		Location: "Canada / Remote"
		},
		{
			JobTitle: "Frontend Developer", 
			JobDescript: `Maintain, review and/or adjust code and architecture. Gather design requirements from user stories, prototypes, 
			              and other internal resources such as project stakeholders and documentation. Ensuring project tasks are completed 
						  within the planned timeframes. Ensuring tools such as Trello and Github are continuously updated with progress. 
						  Implement hi-fidelity prototypes into the existing systems. Develop front end interfaces to meet specified requirements. 
						  Write reusable code and libraries that adhere to industry best practices. Offer creative and efficient solutions to 
						  challenges that arise on existing or new projects.`, 
			DayInLife: `Maintain, review, adjust code and architecture. Assist in Project Management. Communicating with stakeholders on status of 
			            project. Maintain a strong rapport of vision and direction to the team. Mentorship of new developers. Offer creative and 
						efficient solutions to challenges.`,
			LookingFor: `BSc in Computer Science or equivalent. Experience in React, ES6, ESX, Hooks. Can work efficiently independently or with a 
			             team under strict deadlines. Excellent communication, collaborative, problem-solving, and organizational skills.`, 
			JobType: "Full time/ Part time", 
			Compensation: "Discussed during the interview", 
			Location: "Remote" 
		},
		{
			JobTitle: "Full Stack Developer", 
			JobDescript: `Play a key role defining and implementing a robust software architecture within our methodologies. Code middleware 
			              software to automate communications across multiple platforms to support existing and future operations. Maintain active 
						  and open communication among all departments to ensure that activities are meeting quality requirements and performance. 
						  Develop concepts, innovate design, and offer solutions to complex technical challenges. Work with management to create 
						  and adhere to schedules, while maintaining flexibility. to adapt to shifting market demands. Mentor/support Junior Developer 
						  for user interface development.`, 
			DayInLife: `Play key role in implementing robust software architecture. Code middleware software to automate communications across multiple 
			            platforms. Maintain active communication amongst all departments. Develop concepts, innovate design, and offer solutions to complex 
						technical challenges, Mentor/support Junior Developers for user interface development.`,
			LookingFor: `BSc in Computer Science or equivalent. Experience in Git, C#, Python, Net Core Framework, React, ES6, ESX, Hooks. Can work 
			             efficiently independently or with a team under strict deadlines. Excellent communication, collaborative, problem-solving, and 
						 organizational skills.`, 
			JobType: "Full time/ Part Time", 
			Compensation: "Discussed during the interview", 
			Location: "Remote"
		}	
	];
	
	let Graphic = [{
		JobTitle: "UI/ UX Designer", 
		JobDescript: `Create compelling and modern visual design solutions for software dashboards, User-interface, etc. Produce designs that 
		              exceed market standards. Collaborate closely with management, developers, and web designers to define, create, & implement 
					  designs. Offer creative and efficient support to current and potential processes.`, 
		DayInLife: `Create custom animated art design content for company websites. Prepare 3D sketches, layouts, and graphical elements of the 
		            subjects to be rendered using traditional tools, multimedia software, and image processing, layout, and design software. Collaborate 
					closely with management, developers, and web designers to define, create, & implement designs. Produce 3D designs that exceed market 
					standards. Offer creative and efficient support to current and potential processes.`,
		LookingFor: `Previous roles or related design fields is preferred. Experience working on Adobe XD, Prototyping, 3D Design, and more. 
		             Comfortable in a fast passed, creative and strategic environment. Excellent communication, interpersonal, problem solving, 
					 presentation and organizational skills.`, 
		JobType: "Full time/ Part time", 
		Compensation: "Discussed during the interview", 
		Location: "Remote"
		},
		{
			JobTitle: "3D Graphic Designer", 
			JobDescript: `Create custom animated art design content for company websites. Prepare 3D sketches, layouts, and 
			              graphical elements of the subjects to be rendered using traditional tools, multimedia software, and 
						  image processing, layout, and design software. Collaborate closely with management, developers, and web 
						  designers to define, create, & implement designs. Produce 3D designs that exceed market standards. Offer 
						  creative and efficient support to current and potential processes.`, 
			DayInLife: `Create compelling and modern visual design solutions for software dashboards, User-interface, etc. Produce 
			            designs that exceed market standards. Collaborate closely with management, developers, and web designers to define, 
						create, & implement designs. Offer creative and efficient support to current and potential processes.`,
			LookingFor: `Previous roles or related design fields is preferred. Experience working on Adobe XD, Prototyping, 3D Design, and more. 
			             Comfortable in a fast passed, creative and strategic environment. Excellent communication, interpersonal, problem solving, 
						 presentation and organizational skills.`, 
			JobType: "Full time/ Part time", 
			Compensation: "Discussed during the interview", 
			Location: "Remote"
		}
	];
	
	let Admin = [{
		JobTitle: "Human Resources Assistant ", 
		JobDescript: `Account maintenance of all job postings - post, update, and remove ads. Screen, schedule and confirm interviews 
		              with shortlisted candidates. Update internal databases with information sensitive documents. Support a seamless 
					  onboarding/offboarding process of employee. Collect information for Payroll - RTO and payable hours. Prepare HR 
					  related reports as requested. Eager to learn and apply skills to assigned projects while working efficiently to meet 
					  deadline expectation. Comfortable in a fast paced, creative and strategic environment. Excellent communication, interpersonal, 
					  problem-solving, presentation, and organizational skills.`, 
		DayInLife: `Ensuring end-to-end HR needs are addressed. Provide administrative support for the company. Prepare and ensure highest level 
		            of standards for contract drafting, onboarding, and offboarding of members. Create and distribute company wide communication with 
					leads guidance, including the issuance of memos.`,
		LookingFor: `Comfortable in fast paced, creative and strategic environment. Excellent communication, interpersonal, presentation and 
		             organizational skills. Can work efficiently independently or with team under strict deadlines. Experience in Slack, Monday, 
					 Google Workspace.`, 
		JobType: "Full time/ Part time", 
		Compensation: "Discussed during the interview", 
		Location: "Canada / Remote"
	}];
	
	const PopUp = () => {
		
	};
	
	return (
	<>
		<Head>
			<title>Careers</title>
			<meta name="description" content="Desc goes here" />
			<link rel="icon" href="/favicon.ico" />
		</Head>
		<body className={styles.CareersPage}>
			{/*Join the Family*/}
			<div className={styles.JoinFamily}>
				<div className={styles.JoinContent}>
					<div className={styles.JoinContentTitle}>
						<h2>Join the Family!</h2>
					</div>
					<div className={styles.blob}>
						<svg width="400" height="322" viewBox="0 0 400 322" fill="none" xmlns="http://www.w3.org/2000/svg">
							<path fill-rule="evenodd" clip-rule="evenodd" d="M178.912 46.6386C219.815 53.0534 262.247 35.9051 297.955 56.8616C344.651 84.2675 408.016 122.488 399.165 175.904C390.118 230.493 310.375 230.749 264.109 261.101C234.034 280.831 214.565 315.636 178.912 320.395C138.985 325.725 95.4672 316.307 67.463 287.353C39.7616 258.713 46.5523 215.058 39.1602 175.904C28.5517 119.714 -26.3924 51.4067 15.586 12.5781C58.0278 -26.679 121.797 37.6813 178.912 46.6386Z" fill="url(#paint0_linear_430_5581)"/>
							<defs>
								<linearGradient id="paint0_linear_430_5581" x1="0" y1="160.906" x2="400" y2="160.906" gradientUnits="userSpaceOnUse">
								<stop stop-color="#29323C"/>
								<stop offset="1" stop-color="#485563"/>
							</linearGradient>
							</defs>
						</svg>
					</div>
					<div className={styles.Z1}>
						<p>
							Here at the Global Business Consulting Services Group, we offer .... Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
							Aenean nulla donec in mauris maecenas at. Faucibus mattis orci, senectus dictum.
						</p>
					</div>
					<div className={styles.ClippedButton}>
						<p>Join Now</p>
					</div>
				</div>
			</div>
			
			{/*Work with Us*/}
			<div className={styles.WorkWithUs}>
				<div className={styles.WorkWithEle}>
					<div className={styles.MoonStyle}>
						<Image
						  height={388.38}
						  width={500}
						  src={MoonPic}
						  alt="moon"
						/>
					</div>
					<div className={styles.WhyWork}>
						<h3>Why Work With Us</h3>
						<p>
							Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. 
							Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu pellentesque viverra gravida. 
							Rhoncus, egestas egestas et elit donec orci.
						</p>
					</div>
				</div>
				<div className={styles.OriImage}>
					<Image 
					 height={368.49}
					 width={411.84}
					 src={OriPic} 
					 alt="Ori Badran"
					/>
				</div>
			</div>
			
			{/*Open Positions: */}
			<div className={styles.OpenPositions}>
				<h3>Open Positions:</h3>
				<div className={styles.PositionsAlignRight}>
					<div className={styles.PositionAlignChild}>
						<div>
							<h3>IT Positions ({IT.length})</h3>
							<div className={styles.CareerList}>
								{IT.map((ele, i) => {
									return(
										<div key={ele.JobTitle + i} className={styles.CareerCard}>
											<CareerCard info={ele}/>									
										</div>							
									);
								})}
							</div>
						</div>
						
						<div>
							<h3>Graphic Design ({Graphic.length})</h3>
							<div  className={styles.CareerList}>
								{Graphic.map((ele, i) => {
									return(
										<div key={ele.JobTitle + i} className={styles.CareerCard}>
											<CareerCard info={ele}/>									
										</div>									
									);
								})}
							</div>
						</div>
						
						<div>
							<h3>Administrative ({Admin.length})</h3>
							<div  className={styles.CareerList}>
								{Admin.map((ele, i) => {
									return(
										<div key={ele.JobTitle + i}  className={styles.CareerCard}>
											<CareerCard info={ele}/>									
										</div>								
									);
								})}
							</div>						
						</div>
					</div>
				</div>
			</div>
		</body>
	</>
	);
};

export default Careers;