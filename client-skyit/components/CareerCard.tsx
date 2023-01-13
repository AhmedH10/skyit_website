import RightArrowPic from "../public/assets/right-arrow.png";
import styles from "../components/imageCard/ImageCard.module.scss";
import Image from 'next/image';

const CareerCard = ({info}) => {
	return(
		<div>
			<p>{info.Location}</p>
			<h3>{info.JobTitle}</h3>
			<div className={styles.BottomRow}>
				<div><p>{info.JobType}</p></div>
				<div>
					<Image 
						src={RightArrowPic}
						width={30}
						height={15}
					/>
				</div>
			</div>
		</div>
	);
}

export default CareerCard;
