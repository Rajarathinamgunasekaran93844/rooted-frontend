import { useState } from "react";
import rootedLogo from "../../assets/rooted_logo_optimized.png";
import "./Subscribe.css";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

function Subscribe() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    interest: "",
  });

  const [submittedType, setSubmittedType] = useState("");
  const [submittingType, setSubmittingType] = useState("");
  const isSubmitting = Boolean(submittingType);
  const [submissionError, setSubmissionError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setFieldErrors((previous) => {
      if (!previous[name]) return previous;
      const next = { ...previous };
      delete next[name];
      return next;
    });
    setSubmissionError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    const submitter = event.nativeEvent?.submitter;
    const nextSubmittedType = submitter?.value === "newsletter" ? "newsletter" : "subscribe";

    const name = formData.name.trim();
    const email = formData.email.trim();
    const emailInput = event.currentTarget.elements.namedItem("email");
    const nextFieldErrors = {};

    if (!name) {
      nextFieldErrors.name = "Name is required.";
    } else if (name.length > 100) {
      nextFieldErrors.name = "Name must be 100 characters or fewer.";
    }

    if (!email) {
      nextFieldErrors.email = "Email address is required.";
    } else if (
      email.length > 254 ||
      !emailInput ||
      emailInput.validity.typeMismatch ||
      emailInput.validity.tooLong
    ) {
      nextFieldErrors.email = "Enter a valid email address.";
    }

    setFieldErrors(nextFieldErrors);
    setSubmissionError("");
    if (Object.keys(nextFieldErrors).length > 0) return;

    setSubmittingType(nextSubmittedType);

    try {
      const endpoint = nextSubmittedType === "newsletter"
        ? "/api/newsletter"
        : "/api/subscriptions";
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          name: formData.name.trim(),
          email: formData.email.trim().toLowerCase(),
          interest: formData.interest.trim(),
        }),
      });

      const payload = await response.json().catch(() => ({}));

      if (!response.ok) {
        if (payload.fields && typeof payload.fields === "object") {
          const serverFieldErrors = Object.fromEntries(
            ["name", "email"].filter((field) => payload.fields[field])
              .map((field) => [field, payload.fields[field]]),
          );
          if (Object.keys(serverFieldErrors).length > 0) {
            setFieldErrors(serverFieldErrors);
            return;
          }
        }
        throw new Error(payload.message || "We could not save your subscription. Please try again.");
      }

      setSubmittedType(nextSubmittedType);
      setFormData({ name: "", email: "", interest: "" });
      setFieldErrors({});
    } catch (error) {
      setSubmissionError(error.message || "We could not save your subscription. Please try again.");
    } finally {
      setSubmittingType("");
    }
  };

  return (
    <div className="subscribe-page">
      <Navbar />
      <main className="subscribe-section">
        <div className="subscribe-container">

          {/* =========================================
              HERO
          ========================================= */}

          <header className="subscribe-hero">

            <p className="subscribe-eyebrow">
              ROOTED COMMUNITY
            </p>

            {/* <h1 className="subscribe-title">
              STAY ROOTED
            </h1> */}

            <div className="subscribe-logo">
              <img
                src={rootedLogo}
                alt="ROOTED"
              />
            </div>

          </header>


          {/* =========================================
              CONTENT
          ========================================= */}

          <section className="subscribe-content">

            <div className="subscribe-introduction">

              <h1 className="subscribe-label">
                JOIN THE JOURNEY
              </h1>

              <p>
                Follow the sounds, stories and people behind
                ROOTED. Receive updates about our documentary
                films, field recordings, rare instruments and
                cultural archives.
              </p>

              <p>
                Be part of a growing community working to keep
                traditional music alive and connected to the
                future.
              </p>

              {!submittedType && (
                <button
                  type="submit"
                  form="rooted-subscribe-form"
                  name="submissionType"
                  value="subscribe"
                  className="subscribe-community-button"
                  disabled={isSubmitting}
                >
                  {submittingType === "subscribe" ? "Saving your subscription..." : "Subscribe"}
                </button>
              )}

            </div>


            {/* =========================================
                FORM
            ========================================= */}

            <div className="subscribe-form-wrapper">

              {!submittedType ? (
                <form
                  id="rooted-subscribe-form"
                  className="subscribe-form"
                  onSubmit={handleSubmit}
                  noValidate
                >

                  {/* NAME */}

                  <div className="subscribe-field">
                    <label htmlFor="name">
                      Your Name
                    </label>

                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Enter your name"
                      maxLength={100}
                      value={formData.name}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      aria-invalid={Boolean(fieldErrors.name)}
                      aria-describedby={fieldErrors.name ? "name-error" : undefined}
                      required
                    />
                    {fieldErrors.name && (
                      <p id="name-error" className="subscribe-field-error" role="alert">
                        {fieldErrors.name}
                      </p>
                    )}
                  </div>


                  {/* EMAIL */}

                  <div className="subscribe-field">
                    <label htmlFor="email">
                      Email Address
                    </label>

                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="Enter your email address"
                      maxLength={254}
                      value={formData.email}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={fieldErrors.email ? "email-error" : undefined}
                      required
                    />
                    {fieldErrors.email && (
                      <p id="email-error" className="subscribe-field-error" role="alert">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>


                  {/* INTEREST */}

                  <div className="subscribe-field">
                    <label htmlFor="interest">
                      What Interests You?
                    </label>

                    <select
                      id="interest"
                      name="interest"
                      value={formData.interest}
                      onChange={handleChange}
                      disabled={isSubmitting}
                    >
                      <option value="">
                        Select an interest
                      </option>

                      <option value="documentary">
                        Documentary Films
                      </option>

                      <option value="instruments">
                        Rare Instruments
                      </option>

                      <option value="archives">
                        Digital Archives
                      </option>

                      <option value="music">
                        Traditional Music
                      </option>

                      <option value="all">
                        Everything ROOTED
                      </option>
                    </select>
                  </div>


                  {/* SUBMIT */}

                  <button
                    type="submit"
                    name="submissionType"
                    value="newsletter"
                    className="subscribe-button"
                    disabled={isSubmitting}
                  >
                    {submittingType === "newsletter" ? "Joining the newsletter..." : "Subscribe Newsletter"}
                    <span>→</span>
                  </button>

                  {submissionError && (
                    <p className="subscribe-error" role="alert">
                      {submissionError}
                    </p>
                  )}


                  {/* PRIVACY */}

                  <p className="subscribe-privacy">
                    By subscribing, you agree to receive
                    occasional updates from ROOTED. We respect
                    your inbox and will never sell your
                    information.
                  </p>

                </form>
              ) : (

                /* =========================================
                   SUCCESS MESSAGE
                ========================================= */

                <div className="subscribe-success" role="status" aria-live="polite">

                  <div className="success-mark">
                    ✓
                  </div>

                  <span className="success-label">
                    {submittedType === "newsletter" ? "ROOTED NEWSLETTER" : "WELCOME TO ROOTED"}
                  </span>

                  <h2>
                    {submittedType === "newsletter" ? (
                      <>YOU ARE ON THE NEWSLETTER LIST.</>
                    ) : (
                      <>YOU ARE NOW<br />PART OF THE JOURNEY.</>
                    )}
                  </h2>

                  <p>
                    {submittedType === "newsletter"
                      ? "Thank you for subscribing to ROOTED newsletter updates."
                      : "Thank you for joining the ROOTED community. We'll keep you connected to the sounds, stories and traditions we're documenting."}
                  </p>

                  <button
                    type="button"
                    className="subscribe-again"
                    onClick={() => {
                      setSubmittedType("");
                      setSubmissionError("");
                    }}
                  >
                    SUBSCRIBE ANOTHER EMAIL
                  </button>

                </div>
              )}

            </div>

          </section>


          {/* =========================================
              BOTTOM STATEMENT
          ========================================= */}

          {/* <div className="subscribe-bottom">

            <span></span>

            <p>
              PRESERVING THE PAST.
              <br />
              CARRYING IT FORWARD.
            </p>

            <span></span>

          </div> */}

        </div>
      </main>
      <Footer />
    </div>
  );
}

export default Subscribe;
