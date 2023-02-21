import RightArrowPic from "../../public/assets/right-arrow.png";
import styles from "./Careers.module.scss";
import Image from 'next/image';
import Link from "next/link";
import Card from 'react-bootstrap/Card';
import CardGroup from 'react-bootstrap/CardGroup';
import React, { useState, useEffect } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';

interface Props {
	area: string,
	info: any
}

const OnePosition: React.FC<Props> = ({info, area}) => {
	 
	const [lgShow, setLgShow] = useState(false);	  
	const handleClose = () => setLgShow(false);
	
	useEffect(() => {
		const body = document.querySelector("body");
		body.style.overflow = lgShow ? 'hidden' : 'auto';
		body.style.scroll = lgShow ? "no" : "yes";
	 }, [lgShow]);
	 
    
	return(
		<>
        <CardGroup className={styles['positions-subtempl']}>
			<Card className={styles['posit-right']}>
				<Card className={styles['posit-area']}>
				<Card.Header as="h4" className={styles['pos-are']}> { area } </Card.Header>
					<Card className={styles['posit-job']}>
						<Card.Body>
							<Card.Text className="mb-1"> { info[0].Location } </Card.Text>
							<Card.Title as="h4" className="mb-3">{ info[0].JobTitle } </Card.Title>
							<div>
								<Card.Subtitle style={{"float": "left"}}> { info[0].JobType } </Card.Subtitle>
								
								<Card.Link  style={{"float": "right"}} onClick={() => setLgShow(true)}>
									<Image 
									width={30}
									height={15}
									alt="right arrow"
									src={ RightArrowPic }
									/>
								</Card.Link>
							</div>
						</Card.Body>
					</Card>
				</Card>
			</Card>
        </CardGroup>
			<Modal
			contentClassName={styles['job-modal']}
			size="lg"
			show={lgShow}
			onHide={handleClose}
			backdrop="static"
			keyboard={false}
			aria-labelledby="contained-modal-title-vcenter"
			centered
			>
				<Modal.Header closeButton closeVariant="white" style={{"borderBottom": "transparent"}}> </Modal.Header>
				<Modal.Header>
					<Modal.Title 
					className={styles['title-gradient']}
					>
						{info[0].JobTitle}
					</Modal.Title>
				</Modal.Header>
				<Modal.Body>
					<CardGroup className={styles['contact']}>
						<Card className={styles['form']}>
							<Card.Body>
								<Card.Body>
									<Card.Title className={styles['']}>Job Description:</Card.Title>
									<Card.Text className={styles['']}> { info[0].JobDescript } </Card.Text>
								</Card.Body>
								<Card.Body>
									<Card.Title className={styles['']}>Day in the life:</Card.Title>
									<Card.Text className={styles['']}> { info[0].DayInLife } </Card.Text>
								</Card.Body>
								<Card.Body>
									<Card.Title className={styles['']}>What we are looking for:</Card.Title>
									<Card.Text className={styles['']}> { info[0].LookingFor } </Card.Text>
								</Card.Body>
							</Card.Body>
						</Card>
						<Card className={styles['data']}> 
							<Card.Body>
								<Card.Title className="mb-3">Key Details</Card.Title>
								<Card.Text className={styles['']}> Job Type: { info[0].JobType } </Card.Text>
								<Card.Text className={styles['']}> Compensation: { info[0].Compensation } </Card.Text>
								<Card.Text className={styles['']}> Location: { info[0].Location } </Card.Text>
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
        </>
	);
}

export default OnePosition;
