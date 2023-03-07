import React, { useState } from 'react';

import EngineeringPositions from "./EngineeringPositions.tsx";
import MarketingPositions from "./MarketingPositions.tsx";
import DesignPositions from "./DesignPositions.tsx";
import AdministrativePositions from "./AdministrativePositions.tsx";
import styles from "./Careers.module.scss";

//TODO: make a skeleton card of what the popup and job card 

/*
Engineering
	Fleet analyst
Design
Administrative
	Law Assistant
	HR
	RFP Proposal and Report Writer
Sales/Marketing
*/

/*
	{
		JobTitle: string,
		ActionQuestion: string,
		Descript1: string,
		SupportList: list,
		Descript2: string,
		DayInLife: [],
		WhatWeLook: []
	}
*/

const ITProps = [
	{
		JobTitle: "Senior Frontend Developer (React)",
		Descript1: "Whether you are a front-end pro or looking to complement a stellar Developer career we are ready for YOU! SkyIT is a modern tech company that aims to make digital transformations in the Aviation Fleet Industry by providing our partners and clients clean technologies to manage assets, measure and reduce carbon emissions, and streamline operations through Machine Learning and Artificial Intelligence. As a Senior Frontend Developer you will be paving the way of innovation through creative and innovative thinking while using your leadership skills and passion to deliver excellent results for our global industry partners. To support your success we will be providing you with:",
		SupportList: [
			"Comprehensive Project Training",
			"Flexible work schedule – remote work!",
			"Supportive and Creative Team",
			"Commitment to your development and growth"
		],
		Descript2: "The culture you will be a part of at SkyIT is unmatched. We embrace diverse, skilled, and talented team members like yourself who take pride in delivering excellent results. ",
		DayInLife: [
			"Maintain, review and/or adjust code and architecture",
			"Project Management: oversee seamless execution of projects – quality, cost, maintenance of software, direction of projects ",
			"Communicating with stakeholders on status of projects – making adjustments as needed to comply with feedback while meeting company standards",
			"Maintain a strong rapport of vision and direction to the rest of the team – ensuring all projects timelines and milestones are maintained",
			"Mentorship of new developers – offer guidance on best practices, direction of tasks, etc.",
			"Offer creative and efficient solutions to challenges that arise on existing or new projects",
		],
		WhatWeLook: [
			"BCS in Computer Science, Software Engineering, and/or equivalent",
			"Experience with:",
			[
				"ES6, JSX, Hooks and react.js framework",
				"Debugging, performance measurement, and test-driven development",
				"Building large scale responsive web applications",
				"REST principles and exposure to backend APIs",
				"HTML5 and CSS3",
				"Version Control (Git) and related tools such as GitHub and Bitbucket sheets"
			],
			"Can work efficiently independently or with team under strict deadlines",
			"Excellent communication, collaborative, problem-solving, presentation, and organizational skills"
		],
		Italics: "You are a key player in our company as you help us accomplish and expand our mission to impact the Fleet Industry in not only Canada but all over the world!",
		Bold: "For YOU, even Space is NOT the limit!",
		JobType: "Full-time",
		Salary: " $20.00 – $40.00/hour",
		Note: "We require a minimum of 30 hours per week commitment!"
	}
];
	
const AdminProps = [
	{
		JobTitle: "Administrative Assistant",
		Descript: "ARE YOU PASSIONATE ABOUT YOUR WORKSPACE? \n Whether you are an organizational-pro or looking to complement a stellar career we are ready for YOU! \n SkyIT is a modern tech company that aims to make digital transformations in the Aviation Fleet Industry by providing our partners and clients clean technologies to manage assets, measure and reduce carbon emissions, and streamline operations through Machine Learning and Artificial Intelligence. \n As part of our Administration team you will be providing support to our day-to-day tasks by offering/implementing efficient processes – productivity and organizing our business to run smoothly. \n  To support your success we will be providing you with: \nComprehensive Training \nFlexible work schedule – remote work! \nEncouraging and Creative team \nCommitment to your development and growth \nThe culture you will be a part of at SkyIT is unmatched. We embrace diverse, skilled, and talented team members like yourself who take pride in delivering excellent results.",
		DayInLife: "Manage daily administrative tasks – emails, meeting set up, calls, organizing, etc. \nCreate and/or modify documents as requested \nCollect information for weekly/monthly/quarterly reporting \nCoordinate Human Resources activity and maintenance of job posting, resume filtering, interview assistance, onboarding/offboarding and any other relevant documentation \nDetermine and establish efficient Administrative & HR processes \nProvide support to all members of the team when needed"
		WhatWeLook: [
			"Comfortable in a fast paced, creative and strategic environment",
			"Excellent communication, interpersonal, problem-solving, presentation, and organizational skills",
			"Can work efficiently independently or with team under strict deadlines",
			"Experience in work creation, management, and collaborative hubs such as: Slack, Monday, Google Workspace.",
		],
		DescriptCont: "You are a key player in our company as you help us accomplish and expand our mission to impact the Fleet Industry in not only Canada but all over the world!",
	    Bold: "For YOU, even Space is NOT the limit!",
		JobType: "Part-time",
		Salary: "$15.00 – $22.00 per/hour"		
	}
];

const GraphicProps = [

];

const SalesProps = [
	{
		JobTitle: "Software Sales Representative",
		ActionQuestion: "ARE YOU PASSIONATE ABOUT SALES?",
		Descript1: "We are looking for the ultimate sales-pro who can share our passion for innovation and creative solutions that impact the Fleet Industry. If you are looking to make a life-changing move, we are ready for YOU! \nSkyIT is a modern tech company that aims to make digital transformations in the Aviation Fleet Industry by providing our partners and clients clean technologies to manage assets, measure and reduce carbon emissions, and streamline operations through Machine Learning and Artificial Intelligence. \nAs a Sales Representative, you will be building everlasting relationships with potential clients, creating compelling business proposals, and offering meaningful support to your accounts while managing a full sales cycle. \nTo support your success we will be providing you with: ",
		SupportList: [
			"Comprehensive Sales Training",
			"Flexible work schedule – remote work!",
			"Compelling Commission structure",
			"Commitment to your development and growth"
		],
		Descript2: "The culture you will be a part of at SkyIT is unmatched. We embrace diverse, skilled, and talented team members like yourself who take pride in delivering excellent results.",
		DayInLife: [
			"Prospecting new business leads to reach weekly/monthly/quarterly sales targets",
			"Following up on leads and conducting research to identify needs",
			"Data management – ensure that new or existing information is tracked on our CRM system",
			"Continuously improve client and sales outreach strategies with other departments in the organization to optimize the business development process",
			"Attend sales training and develop a deep understanding of the products and services we offer",
			"Offer professional, creative and efficient support to current and potential clients"
		],
		WhatWeLook: [
			"Excited to make positive changes in the Fleet Industry",
			"Results-driven with an ability to meet and exceed sales quotas",
			"Excellent communication, interpersonal, problem-solving, presentation, and organizational skills",
			"Able to participate in trade shows, conferences and networking events to establish strategic partnership and identify new sales opportunities"
		],
		JobType: "Full-time",
		Salary: "$20.00 – $40.00/hour + Commission"
	},
];


const OpenPositions = () => {	
	return(
		<>
			<div className={styles.OpenPositions}>
				<h3 className={styles.PositionsTitle}>Open Positions:</h3>
				<EngineeringPositions info={ITProps} area={"Engineering"} />
				<MarketingPositions info={SalesProps} area={"Sales/Marketing"} />
				<DesignPositions info={GraphicProps} area={"Graphic Design"} />
				<AdministrativePositions info={AdminProps} area={"Administrative"} />
			</div>
		</>
	);
};

export default OpenPositions;