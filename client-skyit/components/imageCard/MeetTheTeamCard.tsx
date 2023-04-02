import { FC } from "react";
import { Card } from "react-bootstrap";
import { CardGroup } from "react-bootstrap";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import styles from "./ImageCard.module.scss";
import Image from "next/image";

interface TeamProps {
  image: any;
  text: string;
}

const TeamMemberCard: FC<TeamProps> = ({ image, text }) => {
  return (
    <>
      <Card className={styles["invisible-background"]}>
        <Image
          alt="team-image"
          src={image}
          className={styles["team-image"]}
        ></Image>
        <p className={styles["team-text"]}>{text}</p>
      </Card>
    </>
  );
};

interface Props {
  title: string;
  image1: any;
  text1: string;
  image2: any;
  text2: string;
  image3: any;
  text3: string;
  image4: any;
  text4: string;
  image5: any;
  text5: string;
  image6: any;
  text6: string;
  image7: any;
  text7: string;
  image8: any;
  text8: string;
}

const MeetTheTeamCard: FC<Props> = ({
  title,
  image1,
  text1,
  image2,
  text2,
  image3,
  text3,
  image4,
  text4,
  image5,
  text5,
  image6,
  text6,
  image7,
  text7,
  image8,
  text8,
}) => {
  return (
    <>
      <div style={{ paddingBottom: "250px" }}>
        <Card className={styles["culture-card"]}>
          <h2>{title}</h2>
          <Row>
            <Col xxl={3} md={6}>
              <TeamMemberCard {...{ image: image1, text: text1 }} />
            </Col>
            <Col xxl={3} md={6}>
              <TeamMemberCard {...{ image: image2, text: text2 }} />
            </Col>
            <Col xxl={3} md={6}>
              <TeamMemberCard {...{ image: image3, text: text3 }} />
            </Col>
            <Col xxl={3} md={6}>
              <TeamMemberCard {...{ image: image4, text: text4 }} />
            </Col>
          </Row>
          <Row>
            <Col xxl={3} md={6}>
              <TeamMemberCard {...{ image: image5, text: text5 }} />
            </Col>
            <Col xxl={3} md={6}>
              <TeamMemberCard {...{ image: image6, text: text6 }} />
            </Col>
            <Col xxl={3} md={6}>
              <TeamMemberCard {...{ image: image7, text: text7 }} />
            </Col>
            <Col xxl={3} md={6}>
              <TeamMemberCard {...{ image: image8, text: text8 }} />
            </Col>
          </Row>
        </Card>
      </div>
    </>
  );
};

export default MeetTheTeamCard;
