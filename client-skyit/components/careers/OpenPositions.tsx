import React, { useState } from 'react';
import styles from "./Careers.module.scss";
// import JobCardModal from "./JobCardModal.tsx";
import JobCardAccordion from "./JobCardAccordion"

// {
// 	JobTitle: string,
// 	Descript: string,
// 	SupportList: [],
// 	DayInLife: [],
// 	WhatWeLook: [],
// 	JobType: string,
// 	Salary: string,
// 	Location: string,
// 	Note: string
// }


// {
// 	JobTitle: string,
// 	Location: string,
// 	JobType: string,
// 	Description: string,
// 	Day: string,
// 	LookingFor: string,
// 	Compensation: string
// }


const ITProps = [
	{
		JobTitle: "Senior Frontend Developer (React)",
		Descript: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu.",
		SupportList: [
			"Comprehensive Project Training",
			"Flexible work schedule – remote work!",
			"Supportive and Creative Team",
			"Commitment to your development and growth"
		],
		DayInLife: [
			"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu.",
			"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu.",
			"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu.",
			"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu.",
			"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu.",
			"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu.",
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
		JobType: "Full-time",
		Salary: "$20 – $40/hour",
		Skill: "Skill",
		Location: "Calgary/Remote",
		Note: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu.",
	},
	{
		JobTitle: "Software Team Lead",
		Descript: "ARE YOU PASSIONATE ABOUT SOFTWARE? Whether you are a pro-leader or looking to complement a stellar Developer career we are ready for YOU! SkyIT is a modern tech company that aims to make digital transformations in the Aviation Fleet Industry by providing our partners and clients clean technologies to manage assets, measure and reduce carbon emissions, and streamline operations through Machine Learning and Artificial Intelligence. As a Software Team Lead you will be paving the way of innovation through leadership, creative and innovative thinking, while using your passion to deliver excellent results for our global industry partners.",
		SupportList: [
			"Comprehensive Project Training",
			"Flexible work schedule – remote work!",
			"Supportive and Creative Team",
			"Commitment to your development and growth"
		],
		DayInLife: [
			"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu.",
			"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu.",
			"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu.",
			"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu.",
			"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu.",
			"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu."
		],
		WhatWeLook: [
			"BCS in Computer Science, Software Engineering, and/or equivalent",
			"Experience in backend developement",
			"Experience in developing, releasing, and maintaining Python and Django apps",
			"Experience in debugging",
			"Experience in building large-scale responsive API’s",
			"Experience in integration performance and test-driven development",
			"Understand REST principles",
			"Can work efficiently independently or with team under strict deadlines",
			"Excellent communication, collaborative, problem-solving, presentation, and organizational skills"
		],
		JobType: "Part-time",
		Salary: "$18-$30/hour",
		Skill: "Skill",
		Location: "Calgary/Remote",
		Note: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu."
	},
	{
		JobTitle: "Backend Developer (Django Rest)",
		Descript: "ARE YOU PASSIONATE ABOUT WEB APPLICATIONS? Whether you are a back-end pro or looking to complement a stellar Developer career we are ready for YOU! SkyIT is a modern tech company that aims to make digital transformations in the Aviation Fleet Industry by providing our partners and clients clean technologies to manage assets, measure and reduce carbon emissions, and streamline operations through Machine Learning and Artificial Intelligence. As a Backend Developer you will be paving the way of innovation through creative and innovative thinking while using your passion to deliver excellent results for our global industry partners.",
		SupportList: [
			"Comprehensive Project Training",
			"Flexible work schedule – remote work!",
			"Supportive and Creative Team",
			"Commitment to your development and growth"
		],
		DayInLife: [
			"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu.",
			"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu.",
			"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu.",
			"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu.",
			"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu.",
			"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu."
		],
		WhatWeLook: [
			"BCS in Computer Science, Software Engineering, and/or equivalent",
			"Portfolio of previous work done in Python and/or Django Rest Framework is required",
			"Experience in MySQL and API Framework is an asset",
			"Excellent communication, collaborative, problem-solving, presentation, and organizational skills"
		],
		JobType: "Part-time",
		Salary: "$16-$30/hour",
		Skill: "Skill",
		Location: "Calgary/Remote",
		Note: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu."
	},
	{
		JobTitle: "Machine Learning Engineer",
		Descript: "ARE YOU PASSIONATE ABOUT SOFTWARE DEVELOPMENT? If you are looking to complement a stellar Developer career we are ready for YOU! SkyIT is a modern tech company that aims to make digital transformations in the Aviation Fleet Industry by providing our partners and clients clean technologies to manage assets, measure and reduce carbon emissions, and streamline operations through Machine Learning and Artificial Intelligence. As a Machine Learning Engineer you will be paving the way of innovation through creative and innovative thinking while using your passion to deliver excellent results for our global industry partners.",
		SupportList: [
			"Comprehensive Project Training",
			"Flexible work schedule – remote work!",
			"Supportive and Creative Team",
			"Commitment to your development and growth"
		],
		DayInLife: [
			"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu.",
			"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu.",
			"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu.",
			"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu.",
			"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu.",
			"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu."
		],
		WhatWeLook: [
			"BCS in Computer Science, Software Engineering, and/or equivalent",
			"Software Development, Machine Learning and/or AI experience is preferred",
			"Fluent in Python",
			"Experience in ML models: deep learning, reinforcement learning, NLP, and others.",
			"Experience in Numpy, Pandas, SciKit Learn",
			"Experience in Pytorch/ Tensorflow",
			"Excellent communication, collaborative, problem-solving, presentation, and organizational skills"
		],
		JobType: "Part-time",
		Salary: "$18-$30/hour",
		Skill: "Skill",
		Location: "Calgary/Remote",
		Note: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu."
	},
	{
		JobTitle: "Backend Developer (ASP.Net Core)",
		Descript: "ARE YOU PASSIONATE ABOUT WEB APPLICATIONS? Whether you are a back-end pro or looking to complement a stellar Developer career we are ready for YOU! SkyIT is a modern tech company that aims to make digital transformations in the Aviation Fleet Industry by providing our partners and clients clean technologies to manage assets, measure and reduce carbon emissions, and streamline operations through Machine Learning and Artificial Intelligence. As a Backend Developer you will be paving the way of innovation through creative and innovative thinking while using your passion to deliver excellent results for our global industry partners.",
		SupportList: [
			"Comprehensive Project Training",
			"Flexible work schedule – remote work!",
			"Supportive and Creative Team",
			"Commitment to your development and growth"
		],
		DayInLife: [
			"Architect, design, and implement scalable, secure, highly available, backend services",
			"Manage DevOps with code reviews and quality for internal and external teams",
			"Design, develop, document, and maintain APIs serving a full suite of digital products/apps",
			"Monitor and support our infrastructure systems (cloud services, databases, applications)",
			"Developing additional functionality of the MH IoT services",
			"Responsible for Pull Request review and participation"
		],
		WhatWeLook: [
			"BCS in Computer Science, Software Engineering, and/or equivalent",
			"Experience in C#, Net Core software framework, and Design patterns",
			"Proficient with version control (Git)",
			"Can work efficiently independently or with a team under strict deadlines",
			"Excellent communication, collaborative, problem-solving, presentation, and organizational skills"
		],
		JobType: "Part-time",
		Salary: "$16-$25/hour",
		Skill: "Skill",
		Location: "Calgary/Remote",
		Note: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu."
	},
	{
		JobTitle: "Full Stack Developer (Angular ASP.NET Core)",
		Descript: "ARE YOU PASSIONATE ABOUT WEB APPLICATIONS? Whether you are a pro or looking to complement a stellar Developer career we are ready for YOU! SkyIT is a modern tech company that aims to make digital transformations in the Aviation Fleet Industry by providing our partners and clients clean technologies to manage assets, measure and reduce carbon emissions, and streamline operations through Machine Learning and Artificial Intelligence. As a Full Stack Developer you will be paving the way of innovation through creative and innovative thinking while using your passion to deliver excellent results for our global industry partners.",
		SupportList: [
			"Comprehensive Project Training",
			"Flexible work schedule – remote work!",
			"Supportive and Creative Team",
			"Commitment to your development and growth"
		],
		DayInLife: [
			"Play a key role defining and implementing a robust software architecture within our methodologies",
			"Code middleware software to automate communications across multiple platforms to support existing and future operations",
			"Maintain active and open communication among all departments to ensure that activities are meeting quality requirements and performance",
			"Develop concepts, innovate design, and offer solutions to complex technical challenges",
			"Work with management to create and adhere to schedules, while maintaining flexibility to adapt to shifting market demands",
			"Mentor/support Junior Developer for user interface development"
		],
		WhatWeLook: [
			"BCS in Computer Science, Software Engineering, and/or equivalent",
			"Excellent communication, collaborative, problem-solving, presentation, and organizational skills",
			"Capable of working independently and within an agile development team to build and improve complex software systems for critical business processes",
			"Experience with Angular, HTML5, JavaScript/TypeScript, CSS in a complex user interface",
			"Experience with coding for micro services, object-oriented programming and dependency injection",
			"Experience with UI frameworks such as Bootstrap, Kendo, etc."
		],
		JobType: "Part-time",
		Salary: "$15-$30/hour",
		Skill: "Skill",
		Location: "Calgary/Remote",
		Note: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu."
	},
	{
		JobTitle: "Front End Developer (React)",
		Descript: "ARE YOU PASSIONATE ABOUT WEB APPLICATIONS? Whether you are a front-end pro or looking to complement a stellar Developer career we are ready for YOU! SkyIT is a modern tech company that aims to make digital transformations in the Aviation Fleet Industry by providing our partners and clients clean technologies to manage assets, measure and reduce carbon emissions, and streamline operations through Machine Learning and Artificial Intelligence. As a Frontend Developer you will be paving the way of innovation through creative and innovative thinking while using your passion to deliver excellent results for our global industry partners.",
		SupportList: [
			"Comprehensive Project Training",
			"Flexible work schedule – remote work!",
			"Supportive and Creative Team",
			"Commitment to your development and growth"
		],
		DayInLife: [
			"Maintain, review and/or adjust code and architecture",
			"Assist in Project Management: oversee seamless execution of projects – quality, cost, maintenance of software, direction of projects",
			"Communicating with stakeholders on status of projects – making adjustments as needed to comply with feedback while meeting company standards",
			"Maintain a strong rapport of vision and direction to the rest of the team",
			"Mentorship of new developers",
			"Offer creative and efficient solutions to challenges that arise on existing or new projects"
		],
		WhatWeLook: [
			"BCS in Computer Science, Software Engineering, and/or equivalent",
			"Experience with ES6, JSX, Hooks and react.js framework",
			"Experience with debugging, performance measurement, and test-driven development",
			"Experience with building large scale responsive web applications",
			"Experience with REST principles and exposure to backend APIs",
			"Experience with HTML5 and CSS3",
			"Experience with Version Control (Git) and related tools such as GitHub and Bitbucket sheets",
			"Can work efficiently independently or with team under strict deadlines",
			"Excellent communication, collaborative, problem-solving, presentation, and organizational skills"
		],
		JobType: "Part-time",
		Salary: "$16-$30/hour",
		Skill: "Skill",
		Location: "Calgary/Remote",
		Note: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu."
	},
	{
		JobTitle: "Fleet Analyst",
		Descript: "ARE YOU PASSIONATE ABOUT ANALYZING? Whether you are a research-pro or looking to complement a stellar career we are ready for YOU! SkyIT is a modern tech company that aims to make digital transformations in the Aviation Fleet Industry by providing our partners and clients clean technologies to manage assets, measure and reduce carbon emissions, and streamline operations through Machine Learning and Artificial Intelligence. As our Fleet Analyst, you will be responsible for performing research and analytical work  particularly in the areas of fixed and operating cost management, asset replacement schedules and performance benchmarking.",
		SupportList: [
			"Comprehensive Project Training",
			"Flexible work schedule – remote work!",
			"Supportive and Creative Team",
			"Commitment to your development and growth"
		],
		DayInLife: [
			"Maintain, review and/or adjust code and architecture",
			"Assist in Project Management: oversee seamless execution of projects – quality, cost, maintenance of software, direction of projects",
			"Communicating with stakeholders on status of projects – making adjustments as needed to comply with feedback while meeting company standards",
			"Maintain a strong rapport of vision and direction to the rest of the team",
			"Mentorship of new developers",
			"Offer creative and efficient solutions to challenges that arise on existing or new projects"
		],
		WhatWeLook: [
			"BCS in Computer Science, Software Engineering, and/or equivalent",
			"Experience with ES6, JSX, Hooks and react.js framework",
			"Experience with debugging, performance measurement, and test-driven development",
			"Experience with building large scale responsive web applications",
			"Experience with REST principles and exposure to backend APIs",
			"Experience with HTML5 and CSS3",
			"Experience with Version Control (Git) and related tools such as GitHub and Bitbucket sheets",
			"Can work efficiently independently or with a team under strict deadlines",
			"Excellent communication, collaborative, problem-solving, presentation, and organizational skills"
		],
		JobType: "Part-time",
		Salary: "$15-$22/hour",
		Skill: "Skill",
		Location: "Calgary/Remote",
		Note: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu."
	}
];

const ITProps2 = [
	{
		JobTitle: "Backend Developer",
		Skill: "Skill",
Location: "Canada / Remote",
		JobType: "Full time/ Part time",
		Description: "Gather design requirements from user stories and client feedback. Integrate database requirements and multiple integrations into the backend. Determine database schemas that meet given requirements. Maintain active and open communication among all departments to ensure that activities are meeting quality requirements and performance. Adhere to best practices, proper coding techniques, and collection of documents. Offer creative and efficient solutions to challenges that arise on existing or new projects.",
		Day: "Architect, design, and implement scalable, secure, highly available, backend services. Manage DevOps with code reviews and quality for internal and external teams. Design, develop, document, and maintain APIs serving a full suite of digital products/apps. Monitor and support our infrastructure systems (cloud services, databases, applications). Developing additional functionality of the MH IoT services. Responsible for Pull Request review and participation.",
		LookingFor: "BSc in Computer Science or equivalent. Experience in Git, C#, Python, Net Core Framework. Can work efficiently independently or with a team under strict deadlines. Excellent communication, collaborative, problem-solving, and organizational skills.",
		Compensation: "Discussed during the interview"
	},
	{
		JobTitle: "Frontend Developer",
		Skill: "Skill",
Location: "Canada / Remote",
		JobType: "Full time/ Part time",
		Description: "Maintain, review and/or adjust code and architecture. Gather design requirements from user stories, prototypes, and other internal resources such as project stakeholders and documentation. Ensuring project tasks are completed within the planned timeframes. Ensuring tools such as Trello and Github are continuously updated with progress. Implement hi-fidelity prototypes into the existing systems. Develop front end interfaces to meet specified requirements. Write reusable code and libraries that adhere to industry best practices. Offer creative and efficient solutions to challenges that arise on existing or new projects.",
		Day: "Maintain, review, adjust code and architecture. Assist in Project Management. Communicating with stakeholders on status of project. Maintain a strong rapport of vision and direction to the team. Mentorship of new developers. Offer creative and efficient solutions to challenges.",
		LookingFor: "BSc in Computer Science or equivalent. Experience in React, ES6, ESX, Hooks. Can work efficiently independently or with a team under strict deadlines. Excellent communication, collaborative, problem-solving, and organizational skills.",
		Compensation: "Discussed during the interview"
	},
	{
		JobTitle: "Full Stack Developer",
		Skill: "Skill",
Location: "Canada / Remote",
		JobType: "Full time/ Part Time",
		Description: "Play a key role defining and implementing a robust software architecture within our methodologies. Code middleware software to automate communications across multiple platforms to support existing and future operations. Maintain active and open communication among all departments to ensure that activities are meeting quality requirements and performance. Develop concepts, innovate design, and offer solutions to complex technical challenges. Work with management to create and adhere to schedules, while maintaining flexibility. to adapt to shifting market demands. Mentor/support Junior Developer for user interface development.",
		Day: "Play key role in implementing robust software architecture. Code middleware software to automate communications across multiple platforms. Maintain active communication amongst all departments. Develop concepts, innovate design, and offer solutions to complex technical challenges, Mentor/support Junior Developers for user interface development.",
		LookingFor: "BSc in Computer Science or equivalent. Experience in Git, C#, Python, Net Core Framework, React, ES6, ESX, Hooks. Can work efficiently independently or with a team under strict deadlines. Excellent communication, collaborative, problem-solving, and organizational skills.",
		Compensation: "Discussed during the interview"
	}
];

const AdminProps = [
	{
		JobTitle: "Administrative Assistant",
		Descript: "ARE YOU PASSIONATE ABOUT YOUR WORKSPACE? Whether you are an organizational-pro or looking to complement a stellar career we are ready for YOU!  SkyIT is a modern tech company that aims to make digital transformations in the Aviation Fleet Industry by providing our partners and clients clean technologies to manage assets, measure and reduce carbon emissions, and streamline operations through Machine Learning and Artificial Intelligence.  As part of our Administration team you will be providing support to our day-to-day tasks by offering/implementing efficient processes – productivity and organizing our business to run smoothly.",
		SupportList: [
			"Comprehensive Training",
			"Flexible work schedule – remote work!",
			"Encouraging and Creative team",
			"Commitment to your development and growth"
		],
		DayInLife: [
			"Manage daily administrative tasks – emails, meeting set up, calls, organizing, etc.",
			"Create and/or modify documents as requested",
			"Collect information for weekly/monthly/quarterly reporting",
			"Coordinate Human Resources activity and maintenance of job posting, resume filtering, interview assistance, onboarding/offboarding and any other relevant documentation",
			"Determine and establish efficient Administrative & HR processes",
			"Provide support to all members of the team when needed"
		],
		WhatWeLook: [
			"Comfortable in a fast paced, creative and strategic environment",
			"Excellent communication, interpersonal, problem-solving, presentation, and organizational skills",
			"Can work efficiently independently or with team under strict deadlines",
			"Experience in work creation, management, and collaborative hubs such as: Slack, Monday, Google Workspace.",
		],
		JobType: "Part-time",
		Salary: "$15 – $22 per/hour",
		Skill: "Skill",
		Location: "Calgary/Remote",
		Note: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu."
	},
	{
		JobTitle: "Human Resource Assistant",
		Descript: "ARE YOU PASSIONATE ABOUT PEOPLE? Whether you are an organizational-pro or looking to complement a stellar HR career we are ready for YOU! SkyIT is a modern tech company that aims to make digital transformations in the Aviation Fleet Industry by providing our partners and clients clean technologies to manage assets, measure and reduce carbon emissions, and streamline operations through Machine Learning and Artificial Intelligence. As Human Resources Assistant providing support to our day-to-day tasks by offering/implementing efficient processes to our HR initiatives – productivity and organizing our business to run smoothly.",
		SupportList: [
			"Comprehensive Training",
			"Flexible work schedule – remote work!",
			"Encouraging and Creative team",
			"Commitment to your development and growth"
		],
		DayInLife: [
			"Account maintenance of all job postings – post, update, and remove ads",
			"Screen, schedule and confirm interviews with shortlisted candidates",
			"Update internal databases with information sensitive documents",
			"Support a seamless onboarding/offboarding process of employee",
			"Collect information for Payroll – RTO and payable hours",
			"Prepare HR related reports as requested"
		],
		WhatWeLook: [
			"Comfortable in a fast paced, creative and strategic environment",
			"Excellent communication, interpersonal, problem-solving, presentation, and organizational skills",
			"Can work efficiently independently or with team under strict deadlines",
			"Experience in work creation, management, and collaborative hubs such as: Slack, Monday, Google Workspace."
		],
		JobType: "Part-time",
		Salary: "$15 – $20/hour",
		Skill: "Skill",
		Location: "Calgary/Remote",
		Note: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu."
	},
	{
		JobTitle: "Financial/Risk Analyst",
		Descript: "ARE YOU PASSIONATE ABOUT NUMBERS? Whether you are a numbers-pro or looking to complement a stellar career we are ready for YOU! SkyIT is a modern tech company that aims to make digital transformations in the Aviation Fleet Industry by providing our partners and clients clean technologies to manage assets, measure and reduce carbon emissions, and streamline operations through Machine Learning and Artificial Intelligence. As a Financial/Risk Analyst you will provide support to the team by performing financial analysis and modeling that maximizes profits and asset growth – while minimizing costs and other risks.",
		SupportList: [
			"Comprehensive Training",
			"Flexible work schedule – remote work!",
			"Encouraging and Creative team",
			"Commitment to your development and growth"
		],
		DayInLife: [
			"Prepare various financial analysis such as: financial forecasts, budgets, variance analysis, product cost models and summary information for use in management reporting",
			"Maintain files and update for various KPI metrics, ensuring accuracy in all fields",
			"Provide decision support and analyze key business performance",
			"Assist with preparation of monthly/quarterly/ annual inventory reconciliation and reporting",
			"Create and maintain detailed budget templates",
			"Offer creative and efficient support to current and potential processes"
		],
		WhatWeLook: [
			"Education in Business, Majoring in Finance, Accounting, or Risk Management and Insurance is preferred",
			"Excellent communication, interpersonal, problem-solving, presentation, and organizational skills",
			"Ability to build collaborative business relationships with key stakeholders",
			"Microsoft Excel proficiency & experience (intermediate/complex formulas) and Google sheets"
		],
		JobType: "Part-time",
		Salary: "$15 – $20 per/hour",
		Skill: "Skill",
		Location: "Calgary/Remote",
		Note: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu."
	},
	{
		JobTitle: "Law Assistant",
		Descript: "ARE YOU PASSIONATE ABOUT RESEARCH? Whether you are a technical-pro or looking to complement a stellar law career we are ready for YOU! SkyIT is a modern tech company that aims to make digital transformations in the Aviation Fleet Industry by providing our partners and clients clean technologies to manage assets, measure and reduce carbon emissions, and streamline operations through Machine Learning and Artificial Intelligence. As a Law Assistant, you will be providing support to our day-to-day tasks by offering/implementing efficient processes – productivity and organizing our business to run smoothly.",
		SupportList: [
			"Comprehensive Training",
			"Flexible work schedule – remote work!",
			"Encouraging and Creative team",
			"Commitment to your development and growth"
		],
		DayInLife: [
			"Prepare internal and external communication",
			"Draft corporate and/or commercial agreements and contracts",
			"Provide our clients with the highest standard of service",
			"Offer creative and efficient support to current and potential processes",
			"Manage, organize, and maintain documents in paper or electronic filing systems"
		],
		WhatWeLook: [
			"Education in Law is preferred",
			"Excellent communication, interpersonal, problem-solving, presentation, and organizational skills",
			"Can work efficiently independently or with team under strict deadlines",
			"Proficiency in Conveyancing software, Microsoft Word, Excel, Google Suite"
		],
		JobType: "Part-time",
		Salary: "$18 – $30/hour",
		Skill: "Skill",
		Location: "Calgary/Remote",
		Note: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu."
	},
	{
		JobTitle: "RFP Proposal and Report Writer",
		Descript: "ARE YOU PASSIONATE ABOUT DATA? Whether you are a detailed-pro or looking to complement a stellar career we are ready for YOU! SkyIT is a modern tech company that aims to make digital transformations in the Aviation Fleet Industry by providing our partners and clients clean technologies to manage assets, measure and reduce carbon emissions, and streamline operations through Machine Learning and Artificial Intelligence. As a RFP Proposal and Report Writer, you will be collecting, creating, reviewing, and editing compelling proposals.",
		SupportList: [
			"Comprehensive Project Training",
			"Flexible work schedule – remote work!",
			"Supportive and Creative Team",
			"Commitment to your development and growth"
		],
		DayInLife: [
			"Gather proposal data by identifying sources to coordinate with key providers and other internal contributors if additional support is required",
			"Determine requirements for RFP/RFQ/RFI by identifying and clarifying objectives",
			"Manage proposals to ensure they follow company standards for accuracy, quality, marketing focus, and brand under established deadlines",
		],
		WhatWeLook: [
			"Excellent communication, interpersonal, problem-solving, presentation, and organizational skills",
			"Results-driven with a proven ability to meet and exceed deadline expectations",
			"Experience in work management and collaborative hubs such as: Slack, Monday, Google Workspace",
			"Background in a related field is considered an asset"
		],
		JobType: "Part-time",
		Salary: "$15-$20/hour",
		Skill: "Skill",
		Location: "Calgary/Remote",
		Note: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu."
	}
];

const AdminProps2 = [
	{
		JobTitle: "Human Resources Assistant",
		Skill: "Skill",
		Location: "Canada / Remote",
		JobType: "Full time/ Part time",
		Description: "Account maintenance of all job postings - post, update, and remove ads. Screen, schedule and confirm interviews with shortlisted candidates. Update internal databases with information sensitive documents. Support a seamless onboarding/offboarding process of employee. Collect information for Payroll - RTO and payable hours. Prepare HR related reports as requested. Eager to learn and apply skills to assigned projects while working efficiently to meet deadline expectation. Comfortable in a fast paced, creative and strategic environment. Excellent communication, interpersonal, problem-solving, presentation, and organizational skills.",
		Day: "Ensuring end-to-end HR needs are addressed. Provide administrative support for the company. Prepare and ensure highest level of standards for contract drafting, onboarding, and offboarding of members. Create and distribute company wide communication with leads guidance, including the issuance of memos.",
		LookingFor: "Comfortable in fast paced, creative and strategic environment. Excellent communication, interpersonal, presentation and organizational skills. Can work efficiently independently or with team under strict deadlines. Experience in Slack, Monday, Google Workspace.",
		Compensation: "Discussed during the interview"
	}
];

const GraphicProps = [
	{
		JobTitle: "UI/UX Graphic Designer",
		Descript: "ARE YOU AN OUT-OF-BOX THINKER? Whether you are a graphic-pro or looking to complement a stellar career we are ready for YOU! SkyIT is a modern tech company that aims to make digital transformations in the Aviation Fleet Industry by providing our partners and clients clean technologies to manage assets, measure and reduce carbon emissions, and streamline operations through Machine Learning and Artificial Intelligence. As a UI/UX Graphic Designer, you will be creating captivating content to impact our current and future modern projects – make the vision come to life!",
		SupportList: [
			"Comprehensive Project Training",
			"Flexible work schedule – remote work!",
			"Supportive and Creative team",
			"Commitment to your development and growth"
		],
		DayInLife: [
			"Create compelling and modern 3D visual design solutions for software dashboards, User-interface, etc.",
			"Produce 3D designs that exceed market standards",
			"Collaborate closely with management, developers, and web designers to define, create, & implement designs",
			"Develop and introduce professional presentations to clients",
			"Offer creative and efficient support to current and potential processes"
		],
		WhatWeLook: [
			"Previous roles or related design fields is preferred",
			"Experience working on Adobe XD, Prototyping, 3D design, and more",
			"Comfortable in a fast paced, creative and strategic environment",
			"Excellent communication, interpersonal, problem-solving, presentation, and organizational skills"
		],
		JobType: "Part-time",
		Salary: "$20-$30/hour",
		Skill: "Skill",
		Location: "Calgary/Remote",
		Note: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu."
	}
];

const GraphicProps2 = [
	{
		JobTitle: "UI/ UX Designer",
		Skill: "Skill",
		Location: "Canada / Remote",
		JobType: "Full time/ Part time",
		Description: "Create compelling and modern visual design solutions for software dashboards, User-interface, etc. Produce designs that exceed market standards. Collaborate closely with management, developers, and web designers to define, create, & implement designs. Offer creative and efficient support to current and potential processes.",
		Day: "Create custom animated art design content for company websites. Prepare 3D sketches, layouts, and graphical elements of the subjects to be rendered using traditional tools, multimedia software, and image processing, layout, and design software. Collaborate closely with management, developers, and web designers to define, create, & implement designs.  Produce 3D designs that exceed market standards. Offer creative and efficient support to current and potential processes.",
		LookingFor: "Previous roles or related design fields is preferred. Experience working on Adobe XD, Prototyping, 3D Design, and more. Comfortable in a fast passed, creative and strategic environment. Excellent communication, interpersonal, problem solving, presentation and organizational skills.",
		Compensation: "Discussed during the interview"
	},
	{
		JobTitle: "3D Graphic Designer",
		Skill: "Skill",
		Location: "Canada / Remote",
		JobType: "Full time/ Part time",
		Description: "Create custom animated art design content for company websites. Prepare 3D sketches, layouts, and graphical elements of the subjects to be rendered using traditional tools, multimedia software, and image processing, layout, and design software. Collaborate closely with management, developers, and web designers to define, create, & implement designs.  Produce 3D designs that exceed market standards. Offer creative and efficient support to current and potential processes.",
		Day: "Create compelling and modern visual design solutions for software dashboards, User-interface, etc. Produce designs that exceed market standards. Collaborate closely with management, developers, and web designers to define, create, & implement designs. Offer creative and efficient support to current and potential processes.",
		LookingFor: "Previous roles or related design fields is preferred. Experience working on Adobe XD, Prototyping, 3D Design, and more. Comfortable in a fast passed, creative and strategic environment. Excellent communication, interpersonal, problem solving, presentation and organizational skills.",
		Compensation: "Discussed during the interview"
	}
];

const SalesProps = [
	{
		JobTitle: "Software Sales Representative",
		Descript: "ARE YOU PASSIONATE ABOUT SALES?   We are looking for the ultimate sales-pro who can share our passion for innovation and creative solutions that impact the Fleet Industry. If you are looking to make a life-changing move, we are ready for YOU!  SkyIT is a modern tech company that aims to make digital transformations in the Aviation Fleet Industry by providing our partners and clients clean technologies to manage assets, measure and reduce carbon emissions, and streamline operations through Machine Learning and Artificial Intelligence.  As a Sales Representative, you will be building everlasting relationships with potential clients, creating compelling business proposals, and offering meaningful support to your accounts while managing a full sales cycle.",
		SupportList: [
			"Comprehensive Sales Training",
			"Flexible work schedule – remote work!",
			"Compelling Commission structure",
			"Commitment to your development and growth"
		],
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
		Salary: "$20 – $40/hour + Commission",
		Skill: "Skill",
		Location: "Calgary/Remote",
		Note: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu."
	},
	{
		JobTitle: "Software Sales Associate",
		Descript: "ARE YOU PASSIONATE ABOUT SALES? Whether you are a sales-pro or looking to complement a stellar sales career we are ready for YOU! SkyIT is a modern tech company that aims to make digital transformations in the Aviation Fleet Industry by providing our partners and clients clean technologies to manage assets, measure and reduce carbon emissions, and streamline operations through Machine Learning and Artificial Intelligence. As a Sales Associate, you will be building relationships with potential clients, creating business proposals, and offering meaningful support to your accounts while managing a full sales cycle.",
		SupportList: [
			"Comprehensive Sales Training",
			"Flexible work schedule – remote work!",
			"Compelling Commission structure",
			"Commitment to your development and growth"
		],
		DayInLife: [
			"Assist in prospecting new business leads to reach weekly/monthly/quarterly sales targets",
			"Consistently following up on leads and conducting research to identify needs",
			"Manage CRM system – up to date with all client information",
			"Attend sales training and develop a deep understanding of the products and services we offer",
			"Offer professional, creative and efficient support to current and potential clients",
			"Continuously offer the team support in efficient ways to optimize the business development process"
		],
		WhatWeLook: [
			"Results-driven with an ability to meet and exceed sales quotas",
			"Deliver an elevated and informative experience to our current/potential clients",
			"Excellent communication, interpersonal, problem-solving, presentation, and organizational skills",
			"Able to participate in trade shows, conferences and networking events to establish strategic partnership and identify new sales opportunities",
		],
		JobType: "Full-time",
		Salary: "Commission only",
		Skill: "Skill",
		Location: "Calgary/Remote",
		Note: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu."
	},
	{
		JobTitle: "Sales & Marketing Associate",
		Descript: "ARE YOU PASSIONATE ABOUT STRATEGY? Whether you are a visionary and/or ready to apply your technical skills we are ready for YOU! SkyIT is a modern tech company that aims to make digital transformations in the Aviation Fleet Industry by providing our partners and clients clean technologies to manage assets, measure and reduce carbon emissions, and streamline operations through Machine Learning and Artificial Intelligence. As a Sales & Marketing Associate, you will be utilizing your strategic skills to impact our marketing platforms to connect with new business leads for our Sales Team.",
		SupportList: [
			"Comprehensive Sales Training",
			"Flexible work schedule – remote work!",
			"Compelling Commission structure",
			"Commitment to your development and growth"
		],
		DayInLife: [
			"Prospecting new business leads to reach weekly/monthly/quarterly sales targets",
			"Continuously improve client and sales outreach strategies with other departments in the organization to optimize the business development process",
			"Attend sales training and develop a deep understanding of the products and services at SkyIT – offering professional, creative and efficient support to current and potential clients",
			"Data management – ensure that new or existing information is tracked on our CRM system",
			"Contribute creatively to develop digital strategies that meet client/marketing expectations while meeting company goals and standards",
			"Communicating with stakeholders on status of projects – making adjustments as needed to comply with feedback while meeting company standards",
			"Assist the team on administrative assignments to support an efficient day!"
		],
		WhatWeLook: [
			"Bachelor in Business, Marketing and/or equivalent is preferred",
			"Results-driven with a proven ability to meet and exceed sales quotas",
			"Excellent communication, interpersonal, problem-solving, presentation, and organizational skills",
			"Experience in work creation, management and collaborative hubs such as: Slack, Monday, Google Workspace."
		],
		JobType: "Full-time",
		Salary: "$18 – $25/hour + Commission",
		Skill: "Skill",
		Location: "Calgary/Remote",
		Note: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu."
	}
];


const OpenPositions = () => {

	const [arrowShow, setArrowShow] = useState("visible");

	const handleArrowShow = () => {
		setArrowShow("visible");
	};

	const handleArrowHide = () => {
		setArrowShow("hidden");
	};

	return (
		<>
			<div className={styles.OpenPositions}>
				<h3 className={styles.PositionsTitle}>Open Positions:</h3>
				<JobCardAccordion info={GraphicProps} info2={GraphicProps2} area={"Design"} />
				<JobCardAccordion info={ITProps} info2={ITProps2} area={"Engineering"} />
				{/* <JobCardAccordion info={SalesProps} info2={[]} area={"Sales/Marketing"} /> */}
				{/* <JobCardAccordion info={GraphicProps} info2={GraphicProps2} area={"Design"} /> */}
				<JobCardAccordion info={AdminProps} info2={AdminProps2} area={"Administrative"} />
			</div>
		</>

	);
};

export default OpenPositions;
