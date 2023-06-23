import RightArrowPic from "../../public/assets/chevron-up.png";
import styles from "./Careers.module.scss";
import Image from "next/image";
import Link from "next/link";
import Card from "react-bootstrap/Card";
import CardGroup from "react-bootstrap/CardGroup";
import React, { useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";

interface Props {
  area: string;
  info: any;
  showArrow: any;
  hideArrow: any;
  arrowVis: string;
  info2: any;
}

const JobCardModal: React.FC<Props> = ({
  info,
  info2,
  area,
  showArrow,
  hideArrow,
  arrowVis,
}) => {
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
      });
    };
  };

  const handleOpen = (i: any) => {
    return () => {
      let target = i;
      hideArrow();
      setLgShow((arr) => {
        let arrNew = [...arr];
        arrNew[target] = true;
        return arrNew;
      });
    };
  };

  return (
    <>
      <CardGroup className={styles["positions-subtempl"]}>

        <Card className={styles["posit-right"]}>
          <Card className={styles["posit-area"]}>
            <Card.Header as="h4" className={styles["pos-are"]}>
              {" "}
              {`${area} (${info.length + info2.length})`}{" "}
            </Card.Header>
            {info.map((ele: any, i: any) => {
              return (
				<div className={styles["border-box"]} key={i}>
                <Card className={styles["posit-job"]} key={i}>
                  <Card.Body style={{ display: "flex", alignItems: "center" }}>
                    <div style={{ flex: 1 }}>
                      <Card.Title as="h4" className="mb-1">
                        {ele.JobTitle}
                      </Card.Title>
                      <div>
                        <Card.Text className={`mb-0 ${styles["white-text"]}`}>
                          {ele.Location} - {ele.JobType}
                        </Card.Text>
                      </div>
                    </div>
                    <div>
                      <Card.Link onClick={handleOpen(i)}>
                        <Image
                          width={50}
                          height={80}
                          alt="right arrow"
                          src={RightArrowPic}
                        />
                      </Card.Link>
                    </div>
                  </Card.Body>
                </Card>
				</div>
              );
            })}
            {info2.map((ele: any, i: any) => {
              return (
				<div className={styles["border-box"]} key={i}>
                <Card className={styles["posit-job"]} key={i}>
                  <Card.Body style={{ display: "flex", alignItems: "center" }}>
                    <div style={{ flex: 1 }}>
                      <Card.Title as="h4" className="mb-1">
                        {ele.JobTitle}
                      </Card.Title>
                      <div>
                        <Card.Text className={`mb-0 ${styles["white-text"]}`}>
                          {ele.Location} - {ele.JobType}
                        </Card.Text>
                        <Image src={Rect} alt="" />
                      </div>
                    </div>
                    <div>
                      <Card.Link onClick={handleOpen(i)}>
                        <Image
                          width={50}
                          height={80}
                          alt="right arrow"
                          src={RightArrowPic}
                        />
                      </Card.Link>
                    </div>
                  </Card.Body>
                </Card>
				</div>
              );
            })}
          </Card>
        </Card>
      </CardGroup>
      {info.map((ele: any, i: any) => {
        return (
          <Modal
            contentClassName={styles["job-modal"]}
            size="lg"
            show={lgShow[i]}
            onHide={handleClose(i)}
            backdrop="static"
            keyboard={false}
            aria-labelledby="contained-modal-title-vcenter"
            centered
            key={i}
          >
            <Modal.Header
              closeButton
              closeVariant="white"
              style={{ borderBottom: "transparent" }}
            >
              {" "}
            </Modal.Header>
            <Modal.Header>
              <Modal.Title className={styles["title-gradient"]}>
                {ele.JobTitle}
              </Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <CardGroup className={styles["contact"]}>
                <Card className={styles["form"]}>
                  <Card.Body>
                    <Card.Body>
                      <Card.Title className={styles[""]}>
                        Job Description:
                      </Card.Title>
                      <Card.Text className={styles[""]}>
                        {" "}
                        {ele.Descript}{" "}
                      </Card.Text>
                    </Card.Body>
                    <Card.Body>
                      <Card.Text>
                        To support your success we will be providing you with:
                      </Card.Text>
                      <ul className={styles["job-card-list"]}>
                        {ele.SupportList.map((item: any, i: any) => {
                          return <li key={i}>{item}</li>;
                        })}
                      </ul>
                    </Card.Body>
                    <Card.Body>
                      <Card.Text className={styles[""]}>
                        {" "}
                        The culture you will be a part of at SkyIT is unmatched.
                        We embrace diverse, skilled, and talented team members
                        like yourself who take pride in delivering excellent
                        results.{" "}
                      </Card.Text>
                    </Card.Body>
                    <Card.Body>
                      <Card.Title className={styles[""]}>
                        Day in the life:
                      </Card.Title>
                      <ul className={styles["job-card-list"]}>
                        {ele.DayInLife.map((item: any, i: any) => {
                          return <li key={i}>{item}</li>;
                        })}
                      </ul>
                    </Card.Body>
                    <Card.Body>
                      <Card.Title className={styles[""]}>
                        What we are looking for:
                      </Card.Title>
                      <ul className={styles["job-card-list"]}>
                        {ele.WhatWeLook.map((item: any, i: any) => {
                          return <li key={i}>{item}</li>;
                        })}
                      </ul>
                    </Card.Body>
                  </Card.Body>
                  <Card.Body>
                    <Card.Title className="mb-3">Key Details</Card.Title>
                    <Card.Text className={styles[""]}>
                      {" "}
                      Job Type: {ele.JobType}{" "}
                    </Card.Text>
                    <Card.Text className={styles[""]}>
                      {" "}
                      Salary: {ele.Salary}{" "}
                    </Card.Text>
                    <Card.Text className={styles[""]}>
                      {" "}
                      Location: {ele.Location}{" "}
                    </Card.Text>
                  </Card.Body>
                  <Card.Body>
                    <Card.Text>
                      You are a key player in our company as you help us
                      accomplish and expand our mission to impact the Fleet
                      Industry in not only Canada but all over the world!
                    </Card.Text>
                    <Card.Text>For YOU, even Space is NOT the limit!</Card.Text>
                    {ele.Note.length! ? (
                      <>
                        <Card.Text>Note: </Card.Text>
                        <Card.Text>{ele.Note}</Card.Text>
                      </>
                    ) : null}
                  </Card.Body>
                </Card>
              </CardGroup>
            </Modal.Body>
            <Modal.Footer>
              <div className={styles["b-center"]}>
                <p>
                  If you have what it takes to make a difference send your
                  resume to admin@skyit.services
                </p>
                {/*<p>Send your resume to admin@skyit.services</p>*/}
                <Button
                  variant=""
                  href="mailto:admin@skyit.services?subject=Job Application"
                  className={styles["btn-about"]}
                >
                  Apply Now
                </Button>
              </div>
            </Modal.Footer>
          </Modal>
        );
      })}
      {info2.map((ele: any, i: any) => {
        return (
          <Modal
            contentClassName={styles["job-modal"]}
            size="lg"
            show={lgShow[i + info.length]}
            onHide={handleClose(i + info.length)}
            backdrop="static"
            keyboard={false}
            aria-labelledby="contained-modal-title-vcenter"
            centered
            key={i + info.length}
          >
            <Modal.Header
              closeButton
              closeVariant="white"
              style={{ borderBottom: "transparent" }}
            >
              {" "}
            </Modal.Header>
            <Modal.Header>
              <Modal.Title className={styles["title-gradient"]}>
                {ele.JobTitle}
              </Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <CardGroup className={styles["contact"]}>
                <Card className={styles["form"]}>
                  <Card.Body>
                    <Card.Body>
                      <Card.Title className={styles[""]}>
                        Job Description:
                      </Card.Title>
                      <Card.Text className={styles[""]}>
                        {" "}
                        {ele.Description}{" "}
                      </Card.Text>
                    </Card.Body>
                    <Card.Body>
                      <Card.Title className={styles[""]}>
                        Day in the life:
                      </Card.Title>
                      <Card.Text className={styles[""]}> {ele.Day} </Card.Text>
                    </Card.Body>
                    <Card.Body>
                      <Card.Title className={styles[""]}>
                        What we are looking for:
                      </Card.Title>
                      <Card.Text className={styles[""]}>
                        {" "}
                        {ele.LookingFor}{" "}
                      </Card.Text>
                    </Card.Body>
                  </Card.Body>
                  <Card.Body>
                    <Card.Title className="mb-3">Key Details</Card.Title>
                    <Card.Text className={styles[""]}>
                      {" "}
                      Job Type: {ele.JobType}{" "}
                    </Card.Text>
                    <Card.Text className={styles[""]}>
                      {" "}
                      Compensation: {ele.Compensation}{" "}
                    </Card.Text>
                    <Card.Text className={styles[""]}>
                      {" "}
                      Location: {ele.Location}{" "}
                    </Card.Text>
                  </Card.Body>
                </Card>
              </CardGroup>
            </Modal.Body>
            <Modal.Footer>
              <div className={styles["b-center"]}>
                <p>Send your resume to admin@skyit.services</p>
                <Button
                  variant=""
                  href="mailto:admin@skyit.services?subject=Job Application"
                  className={styles["btn-about"]}
                >
                  Apply Now
                </Button>
              </div>
            </Modal.Footer>
          </Modal>
        );
      })}
    </>
  );
};

export default JobCardModal;
