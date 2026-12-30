import { useState } from "react";
import SectionTitle from "../components/SectionTitle";
import { toast } from "react-toastify";
import { FiMail, FiMapPin, FiPhone, FiSend } from "react-icons/fi";
export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  function change(event) {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  }

  async function submit(event) {
    event.preventDefault();
    setSubmitting(true);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 12000);

    try {
      const response = await fetch("https://formspree.io/f/moewbvnp", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        signal: controller.signal,
        body: JSON.stringify({
          ...form,
          _subject: `Portfolio enquiry from ${form.name.trim()}`,
        }),
      });
      const result = await response.json();

      if (!response.ok) {
        const serviceMessage =
          result && Array.isArray(result.errors)
            ? result.errors[0]?.message
            : null;
        throw new Error(
          serviceMessage || "Formspree did not accept your message.",
        );
      }

      toast.success("Message sent. I will get back to you soon.");
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        toast.error("Sending timed out. Please try again.");
      } else if (error instanceof TypeError) {
        toast.error("Unable to reach the contact service. Please try again.");
      } else {
        toast.error(
          error instanceof Error
            ? error.message
            : "Unable to send your message right now.",
        );
      }
    } finally {
      window.clearTimeout(timeoutId);
      setSubmitting(false);
    }
  }

  return (
    <section className="content-page" id="contact">
      <SectionTitle
        eyebrow="08 / CONTACT"
        title="Have an opportunity in mind?"
        description="Have a project, role, or collaboration in mind? Feel free to reach out."
      />
      <div className="contact-layout">
        <div className="contact-info">
          <a
            className="contact-item"
            href="mailto:abhishekshebannavar1@gmail.com"
          >
            <FiMail />
            <span>
              <small>EMAIL</small>
              <b>abhishekshebannavar1@gmail.com</b>
            </span>
          </a>
          <a className="contact-item" href="tel:8495007528">
            <FiPhone />
            <span>
              <small>PHONE</small>
              <b>+91 8495007528</b>
            </span>
          </a>
          <div className="contact-item">
            <FiMapPin />
            <span>
              <small>LOCATION</small>
              <b>Belagavi, Karnataka, India</b>
            </span>
          </div>
          <p className="muted">
            Interested in Python full-stack development, backend engineering,
            and AI-powered applications.
          </p>
        </div>
        <form
          className="contact-form panel"
          action="https://formspree.io/f/moewbvnp"
          method="POST"
          onSubmit={submit}
        >
          <label>
            Your name
            <input
              name="name"
              value={form.name}
              onChange={change}
              placeholder="Enter your name"
              required
            />
          </label>
          <label>
            Email address
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={change}
              placeholder="Enter your email"
              required
            />
          </label>
          <label>
            Message
            <textarea
              name="message"
              rows="5"
              value={form.message}
              onChange={change}
              placeholder="Write your message..."
              required
            />
          </label>
          <button
            className="btn btn-primary"
            type="submit"
            disabled={submitting}
          >
            {submitting ? "Sending..." : "Send message"} <FiSend />
          </button>
          <small className="form-hint">
            Your message is sent directly from this form.
          </small>
        </form>
      </div>
    </section>
  );
}
