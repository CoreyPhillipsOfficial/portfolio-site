import React from 'react';

import styles from './About.module.css';
import { getImageUrl } from '../../utils';

export const About = () => {
    return (
        <section id='about' className={styles.container}>
            <h2 className={styles.title}>About</h2>
            <div className={styles.content}>
                <img
                    src={getImageUrl('about/globalTransferImage.png')}
                    alt="Me sitting with a laptop"
                    className={styles.aboutImage}
                />
                <ul className={styles.aboutItems}>
                    <li className={styles.aboutItem}>
                        <img src={getImageUrl('about/cursorIcon.png')} alt="Cursor icon" />
                        <div className={styles.aboutItemText}>
                            <h3>Frontend</h3>
                            <p>
                                I build React interfaces with clear layouts and responsive styles.
                            </p>
                        </div>
                    </li>
                    <li className={styles.aboutItem}>
                        <img src={getImageUrl('about/serverIcon.png')} alt="Server icon" />
                        <div className={styles.aboutItemText}>
                            <h3>Backend</h3>
                            <p>
                                My projects include Express APIs, databases, and authentication.
                            </p>
                        </div>
                    </li>
                    <li className={styles.aboutItem}>
                        <img src={getImageUrl('about/cursorIcon.png')} alt="UI icon" />
                        <div className={styles.aboutItemText}>
                            <h3>Interface design</h3>
                            <p>
                                I care about readable pages and straightforward user flows.
                            </p>
                        </div>
                    </li>
                </ul>
            </div>
        </section>
    );
};