import RightArrowPic from "../../public/assets/right-arrow.png";
import styles from "./Careers.module.scss";
import Image from 'next/image';
import Link from "next/link";
import React, { useState } from 'react';
import { Card, Button, CardGroup, Modal } from 'react-bootstrap';
import Accordion from 'react-bootstrap/Accordion';

interface Props {
	info: any,
	info2: any
	area: string,
	showArrow: any,
	hideArrow: any,
	arrowVis: string,
}

const JobCardModal: React.FC<Props> = ({ info, info2, area, showArrow, hideArrow, arrowVis }) => {


	//create a array of booleans
	let ShowModal = [];

	//populate it with false equal to the number of props in the array
	for (let i = 0; i < info.length + info2.length; i++) {
		ShowModal.push(false);
	}

	const [lgShow, setLgShow] = useState(ShowModal);

	//takes in the index and uses it to determine which modal to hide/show
	const handleClose = (i: any) => {
		return () => {
			let target = i;
			showArrow();
			setLgShow((arr) => {
				let arrNew = [...arr];
				arrNew[target] = false;
				return arrNew;
			})
		}
	};

	const handleOpen = (i: any) => {
		return () => {
			let target = i;
			hideArrow();
			setLgShow((arr) => {
				let arrNew = [...arr];
				arrNew[target] = true;
				return arrNew;
			})
		}
	};

	const [dropdownOpen, setDropdownOpen] = useState<number | null>(null);

	const handleDropdownOpen = (index: number) => {
		setDropdownOpen(index === dropdownOpen ? null : index);
	};

	return (
		<>
			<CardGroup className={styles['positions-subtempl']}>
				<Card className={styles['posit-right']}>
					<Card className={styles['posit-area']}>

						<Card.Header as="h4" className={styles['pos-are']}> {`${area} (${info.length + info2.length})`} </Card.Header>
						{
							info.map((ele: any, i: any) => {
								return (
									<Accordion key={i} className={styles['accordion']}>
										<Accordion.Item eventKey={i} className={styles['accordion-item']}>
											<Accordion.Header className={styles['accordion-header']}>
												<Card className={styles['accordion-header-card']}>
													<Card.Title as="h4" className="mb-3">{ele.JobTitle} </Card.Title>
													<Card.Text className="mb-1 text-black"> {ele.Location + " - " + ele.JobType}</Card.Text>
												</Card>
											</Accordion.Header>
											<Accordion.Body className={styles['accordion-body']}>
												<section className={styles['job-desc']}>
													<h1 className="fw-bold text-center">{ele.JobTitle}</h1>
													<hr />

													<header>
														<h5 className="fw-bold">Job Description:</h5>
														<p className="m-4">{ele.Descript}</p>
													</header>

													<article>
														<h5 className="fw-bold">To support your success we will be providing you with:</h5>
														<ul className={styles['job-card-list']}>
															{
																ele.SupportList.map((item: any, i: any) => {
																	return (<li key={i}>{item}</li>);
																})
															}
														</ul>
													</article>

													<article>
														<p className="m-4">The culture you will be a part of at SkyIT is unmatched. We embrace diverse, skilled, and talented team members like yourself who take pride in delivering excellent results.</p>
													</article>

													<article>
														<h5 className="fw-bold">Day in the life:</h5>
														<ul className={styles['job-card-list']}>
															{
																ele.DayInLife.map((item: any, i: any) => {
																	return (<li key={i}>{item}</li>);
																})
															}
														</ul>
													</article>

													<article>
														<h5 className="fw-bold">What we are looking for:</h5>
														<ul className={styles['job-card-list']}>
															{
																ele.WhatWeLook.map((item: any, i: any) => {
																	return (<li key={i}>{item}</li>);
																})
															}
														</ul>
													</article>

													<article>
														<h5 className="fw-bold">Key Details</h5>
														<ul className="list-unstyled">
															<li>Job Type: {ele.JobType}</li>
															<li>Salary: {ele.Salary}</li>
															<li>Location: {ele.Location}</li>
														</ul>
													</article>

													<article>
														<h5>You are a key player in our company as you help us accomplish and expand our mission to impact the Fleet Industry in not only Canada but all over the world!</h5>
														<h5 className="mb-4">For YOU, even Space is NOT the limit!</h5>
														{
															ele.Note.length! ?
																<>
																	<h5>Note:</h5>
																	{ele.Note}
																</>
																: null
														}
													</article>

													<hr />


													<footer className="d-flex flex-column align-items-center">
														<p>If you have what it takes to make a difference send your resume to admin@skyit.services</p>
														{/*<p>Send your resume to admin@skyit.services</p>*/}
														<Button variant="" href="mailto:admin@skyit.services?subject=Job Application" className={styles['btn-about']}>Apply Now</Button>
													</footer>
												</section>
											</Accordion.Body>
										</Accordion.Item>
									</Accordion>
								);
							})
						}
						{
							info2.map((ele: any, i: any) => {
								return (
									<Accordion key={i} className={styles['accordion']}>
										<Accordion.Item eventKey={i} className={styles['accordion-item']}>
											<Accordion.Header className={styles['accordion-header']}>
												<Card className={styles['accordion-header-card']}>
													<Card.Title as="h4" className="mb-3">{ele.JobTitle} </Card.Title>
													<Card.Text className='mb-1 text-black'> {ele.Location + " - " + ele.JobType} </Card.Text>
												</Card>
											</Accordion.Header>
											<Accordion.Body>
												<section className={styles['job-desc']}>
													<header>
														<h1 className="fw-bold text-center">{ele.JobTitle} </h1>
														<hr />

														<h5 className="fw-bold">Job Description:</h5>
														<p className="m-4">{ele.Description}</p>
													</header>

													<article>
														<h5 className="fw-bold">Day in the life:</h5>
														<p className="m-4">{ele.Day}</p>
													</article>

													<article>
														<h5 className="fw-bold">What we are looking for:</h5>
														<p className="m-4">{ele.LookingFor}</p>
													</article>

													<article>
														<h5 className="fw-bold">Key Details</h5>
														<ul className="list-unstyled m-3">
															<li>Job Type: {ele.JobType}</li>
															<li>Compensation: {ele.Compensation}</li>
															<li>Location: {ele.Location}</li>
														</ul>
													</article>
												</section>
											</Accordion.Body>
										</Accordion.Item>
									</Accordion>
								);
							})
						}
					</Card>
				</Card>
			</CardGroup>




			{/* DO NOT DELETE CODE BELOW, USING AS COMPARISON MODEL */}

			<CardGroup className={styles['positions-subtempl']}>
				<Card className={styles['posit-right']}>
					<Card className={styles['posit-area']}>
						<Card.Header as="h4" className={styles['pos-are']}> {`${area} (${info.length + info2.length})`} </Card.Header>
						{
							info.map((ele: any, i: any) => {
								return (
									<Card className={styles['posit-job']} key={i}>
										<Card.Body>
											<Card.Text className={`mb-1 ${styles['black-text']}`}> {ele.Location} </Card.Text>
											<Card.Title as="h4" className="mb-3">{ele.JobTitle} </Card.Title>
											<div>
												<Card.Subtitle style={{ "float": "left" }}> {ele.JobType} </Card.Subtitle>
												<Card.Link style={{ "float": "right" }} onClick={handleOpen(i)}>
													<Image
														width={30}
														height={15}
														alt="down arrow"
														src={RightArrowPic}
													/>
												</Card.Link>
											</div>
										</Card.Body>
									</Card>
								);
							})
						}
						{
							info2.map((ele: any, i: any) => {
								return (
									<Card className={styles['posit-job']} key={i}>
										<Card.Body>
											<Card.Text className={`mb-1 ${styles['black-text']}`}> {ele.Location} </Card.Text>
											<Card.Title as="h4" className="mb-3">{ele.JobTitle} </Card.Title>
											<div>
												<Card.Subtitle style={{ "float": "left" }}> {ele.JobType} </Card.Subtitle>
												<Card.Link style={{ "float": "right" }} onClick={handleOpen(i + info.length)}>
													<Image
														width={30}
														height={15}
														alt="right arrow"
														src={RightArrowPic}
													/>
												</Card.Link>
											</div>
										</Card.Body>
									</Card>
								);
							})
						}
					</Card>
				</Card>
			</CardGroup>
			{
				info.map((ele: any, i: any) => {
					return (
						<Modal
							contentClassName={styles['job-modal']}
							size="lg"
							show={lgShow[i]}
							onHide={handleClose(i)}
							backdrop="static"
							keyboard={false}
							aria-labelledby="contained-modal-title-vcenter"
							centered
							key={i}
						>
							<Modal.Header closeButton closeVariant="white" style={{ "borderBottom": "transparent" }}> </Modal.Header>
							<Modal.Header>
								<Modal.Title
									className={styles['title-gradient']}
								>
									{ele.JobTitle}
								</Modal.Title>
							</Modal.Header>
							<Modal.Body>
								<CardGroup className={styles['contact']}>
									<Card className={styles['form']}>
										<Card.Body>
											<Card.Body>
												<Card.Title className={styles['']}>Job Description:</Card.Title>
												<Card.Text className={styles['']}> {ele.Descript} </Card.Text>
											</Card.Body>
											<Card.Body>
												<Card.Text>To support your success we will be providing you with:</Card.Text>
												<ul className={styles['job-card-list']}>
													{
														ele.SupportList.map((item: any, i: any) => {
															return (<li key={i}>{item}</li>);
														})
													}
												</ul>
											</Card.Body>
											<Card.Body>
												<Card.Text className={styles['']}> The culture you will be a part of at SkyIT is unmatched. We embrace diverse, skilled, and talented team members like yourself who take pride in delivering excellent results. </Card.Text>
											</Card.Body>
											<Card.Body>
												<Card.Title className={styles['']}>Day in the life:</Card.Title>
												<ul className={styles['job-card-list']}>
													{
														ele.DayInLife.map((item: any, i: any) => {
															return (<li key={i}>{item}</li>);
														})
													}
												</ul>
											</Card.Body>
											<Card.Body>
												<Card.Title className={styles['']}>What we are looking for:</Card.Title>
												<ul className={styles['job-card-list']}>
													{
														ele.WhatWeLook.map((item: any, i: any) => {
															return (<li key={i}>{item}</li>);
														})
													}
												</ul>
											</Card.Body>
										</Card.Body>
										<Card.Body>
											<Card.Title className="mb-3">Key Details</Card.Title>
											<Card.Text className={styles['']}> Job Type: {ele.JobType} </Card.Text>
											<Card.Text className={styles['']}> Salary: {ele.Salary} </Card.Text>
											<Card.Text className={styles['']}> Location: {ele.Location} </Card.Text>
										</Card.Body>
										<Card.Body>
											<Card.Text>You are a key player in our company as you help us accomplish and expand our mission to impact the Fleet Industry in not only Canada but all over the world!</Card.Text>
											<Card.Text>For YOU, even Space is NOT the limit!</Card.Text>
											{
												ele.Note.length! ?
													<>
														<Card.Text>Note: </Card.Text>
														<Card.Text>{ele.Note}</Card.Text>
													</>
													: null
											}
										</Card.Body>
									</Card>
								</CardGroup>
							</Modal.Body>
							<Modal.Footer>
								<div className={styles['b-center']}>
									<p>If you have what it takes to make a difference send your resume to admin@skyit.services</p>
									{/*<p>Send your resume to admin@skyit.services</p>*/}
									<Button variant="" href="mailto:admin@skyit.services?subject=Job Application" className={styles['btn-about']}>Apply Now</Button>
								</div>
							</Modal.Footer>
						</Modal>
					);
				})
			}
			{
				info2.map((ele: any, i: any) => {
					return (
						<Modal
							contentClassName={styles['job-modal']}
							size="lg"
							show={lgShow[i + info.length]}
							onHide={handleClose(i + info.length)}
							backdrop="static"
							keyboard={false}
							aria-labelledby="contained-modal-title-vcenter"
							centered
							key={i + info.length}
						>
							<Modal.Header closeButton closeVariant="white" style={{ "borderBottom": "transparent" }}> </Modal.Header>
							<Modal.Header>
								<Modal.Title
									className={styles['title-gradient']}
								>
									{ele.JobTitle}
								</Modal.Title>
							</Modal.Header>
							<Modal.Body>
								<CardGroup className={styles['contact']}>
									<Card className={styles['form']}>
										<Card.Body>
											<Card.Body>
												<Card.Title className={styles['']}>Job Description:</Card.Title>
												<Card.Text className={styles['']}> {ele.Description} </Card.Text>
											</Card.Body>
											<Card.Body>
												<Card.Title className={styles['']}>Day in the life:</Card.Title>
												<Card.Text className={styles['']}> {ele.Day} </Card.Text>
											</Card.Body>
											<Card.Body>
												<Card.Title className={styles['']}>What we are looking for:</Card.Title>
												<Card.Text className={styles['']}> {ele.LookingFor} </Card.Text>
											</Card.Body>
										</Card.Body>
										<Card.Body>
											<Card.Title className="mb-3">Key Details</Card.Title>
											<Card.Text className={styles['']}> Job Type: {ele.JobType} </Card.Text>
											<Card.Text className={styles['']}> Compensation: {ele.Compensation} </Card.Text>
											<Card.Text className={styles['']}> Location: {ele.Location} </Card.Text>
										</Card.Body>
									</Card>
								</CardGroup>
							</Modal.Body>
							<Modal.Footer>
								<div className={styles['b-center']}>
									<p>Send your resume to admin@skyit.services</p>
									<Button variant="" href="mailto:admin@skyit.services?subject=Job Application" className={styles['btn-about']}>Apply Now</Button>
								</div>
							</Modal.Footer>
						</Modal>
					);
				})
			}

		</>
	);
}

export default JobCardModal;
