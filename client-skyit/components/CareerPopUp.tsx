

const CareerPopUp = ({JobTitle, JobDescript, DayInLife, LookingFor, JobType, Compensation, Location}) => {
	return(
		<>
			<div>
				<h3>JobTitle</h3>
				<button>X</button>
				<div>
					<div>
						<h4>Job Description:</h4>
						<p>{JobDescript}</p>
					</div>
					<div>
						<h4>Day in the life:</h4>
						<p>{DayInLife}</p>
					</div>
					<div>
						<h4>What we are looking for:</h4>
						<p>{LookingFor}</p>
					</div>
					<div>
						<h4>Key Details</h4>
						<div>
							<p>Job Type: {JobType}</p>
							<p>Compensation: {Compensation}</p>
							<p>Location: {Location}</p>
						</div>
					</div>
				</div>
			</div>
			<p>Send your resume to hr@gbcsgroup.com</p>
			<a href="mailto:hr@gbcsgroup.com"><button>Apply Now</button></a>
		</>
	);
}

export default CareerPopUp;
