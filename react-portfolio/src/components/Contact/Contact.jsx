import React from "react";

import styles from './Contact.module.css';
import { getImageUrl } from "../../utils";

export const Contact = () => {
    return <footer id="contact" className={styles.container}>
        <div className={styles.text}>
            <h2>Contact</h2>
            <p>Find me on GitHub or LinkedIn.</p>
        </div>
        <ul className={styles.links}>
            <li className={styles.link}>
                <img src={getImageUrl('contact/linkedinIcon.png')} alt="LinkedIn icon" />
                <a href="https://www.linkedin.com/in/coreyphillipslinked/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            </li>
            <li className={styles.link}>
                <img src={getImageUrl('contact/githubIcon.png')} alt="GitHub icon" />
                <a href="https://github.com/CoreyPhillipsOfficial" target="_blank" rel="noopener noreferrer">GitHub</a>
            </li>
        </ul>
    </footer>;
}