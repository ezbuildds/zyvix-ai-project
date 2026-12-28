import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Footer from "../Footer.jsx";
import base from "../../css/About.module.css";
import styles from "../../css/Contact.module.css";

const SUPPORT_EMAIL = "ezbuildds@gmail.com";
const topics = ["General question", "Payment or credits", "Bug report", "Feature idea"];
export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", topic: topics[0], message: "" });
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`${form.topic} from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nName: ${form.name}\nEmail: ${form.email}`);
    window.location.href = `mailto:${SUPPORT_EMAIL}?subject=${subject}&body=${body}`;
  };
  return (
    <>
      <div className={base.page}>
        <nav className={base.nav}>
          <Link to="/" className={base.logo}>Zyvix.ai</Link>
          <Link to="/dashboard" className={base.navLink}>Open dashboard</Link>
        </nav>

        <main className={`${base.main} ${styles.layout}`}>
          <div>
            <h1 className={styles.title}>Contact us</h1>
            <p className={styles.intro}>
              Stuck with a tool, a payment or your credits? Write to us and tell us what happened.
            </p>
            <p className={styles.intro}>
              Email: <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
            </p>
            <p className={styles.tip}>
              For payment problems, add your Razorpay payment ID. Never send your password, OTP or card details.
            </p>
          </div>

          <form className={styles.form} onSubmit={submit}>
            <label>
              Your name
              <input name="name" value={form.name} onChange={change} autoComplete="name" required />
            </label>
            <label>
              Your email
              <input name="email" type="email" value={form.email} onChange={change} autoComplete="email" required />
            </label>
            <label>
              Topic
              <select name="topic" value={form.topic} onChange={change}>
                {topics.map((t) => <option key={t}>{t}</option>)}
              </select>
            </label>
            <label>
              Message
              <textarea name="message" rows="5" value={form.message} onChange={change} required />
            </label>
            <button type="submit">Open email to send</button>
          </form>
        </main>
      </div>
      <Footer />
    </>
  );
}