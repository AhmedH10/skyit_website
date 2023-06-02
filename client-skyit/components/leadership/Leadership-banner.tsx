import React from "react";
import styles from "./Leadership.module.css";
import { Container } from "react-bootstrap";
import Navigation_v2 from "../../components/shared/nav/Navigation_v2";

const LeadershipBanner = () => {
  return (
    <>
      <Container className={styles["leadership-banner"]}>
        {/* <Navigation /> */}
        <Navigation_v2 />
        <div className={styles["leadership-banner-content"]}>
        </div>
      </Container>
    </>
  );
};

export default LeadershipBanner;
