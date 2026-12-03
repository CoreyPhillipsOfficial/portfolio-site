import React from "react";

import styles from "./Hero.module.css";
import { getImageUrl } from "../../utils";

export const Hero = () => {
  return (
    <section className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Hi, I'm Corey</h1>
        <p className={styles.description}>
          I build practical web apps and tools. Explore a few projects and
          the technologies I use.
        </p>
        <a
          href="#contact"
          className={styles.contactBtn}
        >
          Contact Me
        </a>
      </div>
      <img
        src={getImageUrl("hero/corey-profile-picture.png")}
        alt="Portrait of Corey Phillips"
        className={styles.heroImg}
      />
      <div className={styles.topBlur} />
      <div className={styles.bottomBlur} />
    </section>
  );
};
