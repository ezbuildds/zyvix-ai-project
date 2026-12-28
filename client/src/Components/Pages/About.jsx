import { useEffect } from "react";
import { Link } from "react-router-dom";
import Footer from "../Footer.jsx";
import styles from "../../css/About.module.css";

const tools = [
    { name: "Article writer", text: "Give a topic and get a full draft you can edit." },
    { name: "Blog title generator", text: "Get title ideas when you are stuck on the headline." },
    { name: "Image generator", text: "Describe a picture in words and get the image." },
    { name: "Background remover", text: "Upload a photo and get it back without the background." },
];

export default function About() {
    useEffect(() => { window.scrollTo(0, 0) }, []);

    return (
        <>
            <div className={styles.page}>
                <nav className={styles.nav}>
                    <Link to="/" className={styles.logo}>Zyvix.ai</Link>
                    <Link to="/dashboard" className={styles.navLink}>Open dashboard</Link>
                </nav>

                <header className={styles.hero}>
                    <h1>One place for your words and pictures</h1>
                    <p>
                        Zyvix.ai is an AI content platform for bloggers, students and creators.
                        Write articles, find titles, make images and clean up photos without
                        jumping between different apps.
                    </p>
                </header>

                <main className={styles.main}>
                    <section className={styles.row}>
                        <h2>What you can do</h2>
                        <dl>
                            {tools.map((t) => (
                                <div key={t.name} className={styles.tool}>
                                    <dt>{t.name}</dt>
                                    <dd>{t.text}</dd>
                                </div>
                            ))}
                        </dl>
                    </section>

                    <section className={styles.row}>
                        <h2>How credits work</h2>
                        <p>
                            Every account starts with 10 free credits, so you can try Zyvix.ai
                            before paying. When you need more, pick a monthly or yearly plan.
                            Payments are handled by Stripe.
                        </p>
                    </section>

                    <section className={styles.row}>
                        <h2>Who built it</h2>
                        <p>
                            Zyvix.ai is built by Manu Patel, an MCA student and full-stack
                            developer, using MongoDB, Express, React and Node.js.
                        </p>
                    </section>

                    <section className={styles.cta}>
                        <h2>Make your first piece today</h2>
                        <Link to="/dashboard" className={styles.button}>Start creating</Link>
                    </section>
                </main>
            </div>
            <Footer />
        </>
    );
}