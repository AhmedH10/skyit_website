import RightArrowPic from "../public/assets/right-arrow.png";
import styles from "../components/imageCard/ImageCard.module.scss";
import Image from 'next/image';
import Link from "next/link";
import Card from 'react-bootstrap/Card';
import CardGroup from 'react-bootstrap/CardGroup';
import React, { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';

const CareerCard = ({info, area}) => {
	const handleClose = () => setLgShow(false);
    const [lgShow, setLgShow] = useState(false);
	return(
		<>
        <CardGroup className={styles['positions-subtempl']}>
			<Card className={styles['posit-right']}>
				<Card className={styles['posit-area']}>
				<Card.Header as="h4" className={styles['pos-are']}> { area } </Card.Header>
				{
					info.map((ele, i) => {
						return(
							<Card className={styles['posit-job']}>
								<Card.Body>
									<Card.Text className="mb-1"> { ele.Location } </Card.Text>
									<Card.Title as="h4" className="mb-3">{ ele.JobTitle } </Card.Title>
									<div>
										<Card.Subtitle style={{"float": "left"}}> { ele.JobType } </Card.Subtitle>
										<Card.Link href="#" style={{"float": "right"}} onClick={() => setLgShow(true)}>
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
						);
					})
				}
				</Card>
			</Card>
        </CardGroup>
		{
			info.map((ele, i) => {
				return(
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
								{ele.JobTitle}
							</Modal.Title>
						</Modal.Header>
						<Modal.Body>
							<CardGroup className={styles['contact']}>
								<Card className={styles['form']}>
									<Card.Body>
										<Card.Body>
											<Card.Title className={styles['']}>Job Description:</Card.Title>
											<Card.Text className={styles['']}> { ele.JobDescript } </Card.Text>
										</Card.Body>
										<Card.Body>
											<Card.Title className={styles['']}>Day in the life:</Card.Title>
											<Card.Text className={styles['']}> { ele.DayInLife } </Card.Text>
										</Card.Body>
										<Card.Body>
											<Card.Title className={styles['']}>What we are looking for:</Card.Title>
											<Card.Text className={styles['']}> { ele.LookingFor } </Card.Text>
										</Card.Body>
									</Card.Body>
								</Card>
								<Card className={styles['data']}> 
									<Card.Body>
										<Card.Title className="mb-3">Key Details</Card.Title>
										<Card.Text className={styles['']}> Job Type: { ele.JobType } </Card.Text>
										<Card.Text className={styles['']}> Compensation: { ele.Compensation } </Card.Text>
										<Card.Text className={styles['']}> Location: { ele.Location } </Card.Text>
									</Card.Body>
								</Card>
							</CardGroup>
						</Modal.Body>
						<Modal.Footer>
							<div className={styles['b-center']}>
								<p>Send your resume to hr@gbcsgroup.com</p>
								<Button variant="" href="mailto:hr@gbcsgroup.com?subject=Job Application" className={styles['btn-about']}>Apply Now</Button>
							</div>
						</Modal.Footer>
					</Modal>
				);
			})
		}
        </>
	);
}

export default CareerCard;
