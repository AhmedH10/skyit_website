import React, { useState } from 'react';
import OnePosition from "./OnePosition.tsx";
import TwoPosition from "./TwoPosition.tsx";
import ThreePosition from "./ThreePosition.tsx";
import styles from "../imageCard/ImageCard.module.scss";

const ITProps = [
	{
		JobTitle: "Backend Developer", 
		JobDescript: "Gather design requirements from user stories and client feedback. Integrate database requirements and multiple integrations into the backend. Determine database schemas that meet given requirements. Maintain active and open communication among all departments to ensure that activities are meeting quality requirements and performance. Adhere to best practices, proper coding techniques, and collection of documents. Offer creative and efficient solutions to challenges that arise on existing or new projects.", 
		DayInLife: "Architect, design, and implement scalable, secure, highly available, backend services. Manage DevOps with code reviews and quality for internal and external teams. Design, develop, document, and maintain APIs serving a full suite of digital products/apps. Monitor and support our infrastructure systems (cloud services, databases, applications). Developing additional functionality of the MH IoT services. Responsible for Pull Request review and participation.",
		LookingFor: "BSc in Computer Science or equivalent. Experience in Git, C#, Python, Net Core Framework. Can work efficiently independently or with a team under strict deadlines. Excellent communication, collaborative, problem-solving, and organizational skills.", 
		JobType: "Full time/ Part time", 
		Compensation: "Discussed during the interview", 
		Location: "Canada / Remote"
	},
	{
		JobTitle: "Frontend Developer", 
		JobDescript: "Maintain, review and/or adjust code and architecture. Gather design requirements from user stories, prototypes, and other internal resources such as project stakeholders and documentation. Ensuring project tasks are completed within the planned timeframes. Ensuring tools such as Trello and Github are continuously updated with progress. Implement hi-fidelity prototypes into the existing systems. Develop front end interfaces to meet specified requirements. Write reusable code and libraries that adhere to industry best practices. Offer creative and efficient solutions to challenges that arise on existing or new projects.", 
		DayInLife: "Maintain, review, adjust code and architecture. Assist in Project Management. Communicating with stakeholders on status of project. Maintain a strong rapport of vision and direction to the team. Mentorship of new developers. Offer creative and efficient solutions to challenges.",
		LookingFor: "BSc in Computer Science or equivalent. Experience in React, ES6, ESX, Hooks. Can work efficiently independently or with a team under strict deadlines. Excellent communication, collaborative, problem-solving, and organizational skills.", 
		JobType: "Full time/ Part time", 
		Compensation: "Discussed during the interview", 
		Location: "Remote" 
	},
	{
		JobTitle: "Full Stack Developer", 
		JobDescript: "Play a key role defining and implementing a robust software architecture within our methodologies. Code middleware software to automate communications across multiple platforms to support existing and future operations. Maintain active and open communication among all departments to ensure that activities are meeting quality requirements and performance. Develop concepts, innovate design, and offer solutions to complex technical challenges. Work with management to create and adhere to schedules, while maintaining flexibility. to adapt to shifting market demands. Mentor/support Junior Developer for user interface development.", 
		DayInLife: "Play key role in implementing robust software architecture. Code middleware software to automate communications across multiple platforms. Maintain active communication amongst all departments. Develop concepts, innovate design, and offer solutions to complex technical challenges, Mentor/support Junior Developers for user interface development.",
		LookingFor: "BSc in Computer Science or equivalent. Experience in Git, C#, Python, Net Core Framework, React, ES6, ESX, Hooks. Can work efficiently independently or with a team under strict deadlines. Excellent communication, collaborative, problem-solving, and organizational skills.", 
		JobType: "Full time/ Part Time", 
		Compensation: "Discussed during the interview", 
		Location: "Remote"
	}	
];
	
const AdminProps = [
	{
		JobTitle: "Human Resources Assistant ", 
		JobDescript: "Account maintenance of all job postings - post, update, and remove ads. Screen, schedule and confirm interviews with shortlisted candidates. Update internal databases with information sensitive documents. Support a seamless onboarding/offboarding process of employee. Collect information for Payroll - RTO and payable hours. Prepare HR related reports as requested. Eager to learn and apply skills to assigned projects while working efficiently to meet deadline expectation. Comfortable in a fast paced, creative and strategic environment. Excellent communication, interpersonal, problem-solving, presentation, and organizational skills.", 
		DayInLife: "Ensuring end-to-end HR needs are addressed. Provide administrative support for the company. Prepare and ensure highest level of standards for contract drafting, onboarding, and offboarding of members. Create and distribute company wide communication with leads guidance, including the issuance of memos.",
		LookingFor: "Comfortable in fast paced, creative and strategic environment. Excellent communication, interpersonal, presentation and organizational skills. Can work efficiently independently or with team under strict deadlines. Experience in Slack, Monday, Google Workspace.", 
		JobType: "Full time/ Part time", 
		Compensation: "Discussed during the interview", 
		Location: "Canada / Remote"
	}
];

const GraphicProps = [
	{
		JobTitle: "UI/ UX Designer", 
		JobDescript: "Create compelling and modern visual design solutions for software dashboards, User-interface, etc. Produce designs that exceed market standards. Collaborate closely with management, developers, and web designers to define, create, & implement designs. Offer creative and efficient support to current and potential processes.", 
		DayInLife: "Create custom animated art design content for company websites. Prepare 3D sketches, layouts, and graphical elements of the subjects to be rendered using traditional tools, multimedia software, and image processing, layout, and design software. Collaborate closely with management, developers, and web designers to define, create, & implement designs. Produce 3D designs that exceed market standards. Offer creative and efficient support to current and potential processes.",
		LookingFor: "Previous roles or related design fields is preferred. Experience working on Adobe XD, Prototyping, 3D Design, and more. Comfortable in a fast passed, creative and strategic environment. Excellent communication, interpersonal, problem solving, presentation and organizational skills.", 
		JobType: "Full time/ Part time", 
		Compensation: "Discussed during the interview", 
		Location: "Remote"
	},
	{
		JobTitle: "3D Graphic Designer", 
		JobDescript: "Create custom animated art design content for company websites. Prepare 3D sketches, layouts, and graphical elements of the subjects to be rendered using traditional tools, multimedia software, and image processing, layout, and design software. Collaborate closely with management, developers, and web designers to define, create, & implement designs. Produce 3D designs that exceed market standards. Offer creative and efficient support to current and potential processes.", 
		DayInLife: "Create compelling and modern visual design solutions for software dashboards, User-interface, etc. Produce designs that exceed market standards. Collaborate closely with management, developers, and web designers to define, create, & implement designs. Offer creative and efficient support to current and potential processes.",
		LookingFor: "Previous roles or related design fields is preferred. Experience working on Adobe XD, Prototyping, 3D Design, and more. Comfortable in a fast passed, creative and strategic environment. Excellent communication, interpersonal, problem solving, presentation and organizational skills.", 
		JobType: "Full time/ Part time", 
		Compensation: "Discussed during the interview", 
		Location: "Remote"
	}
];


const OpenPositions = () => {	
	return(
		<>
			<div className={styles.OpenPositions}>
				<h3 className={styles.PositionsTitle}>Open Positions:</h3>
				<ThreePosition info={ITProps} area={"IT Positions"} />
				<TwoPosition info={GraphicProps} area={"Graphic Design"} />
				<OnePosition info={AdminProps} area={"Administrative"} />	
			</div>
		</>
	);
};

export default OpenPositions;