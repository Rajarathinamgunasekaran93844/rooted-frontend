import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";

import "./InstrumentDetails.css";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import useCatalogData from "../../hooks/useCatalogData";

import yalImage from "../../assets/instruments/Yal_358_454.jpg";
import kinnaramImage from "../../assets/instruments/kinnaram_358_454.jpg";
import panchamugaImage from "../../assets/instruments/panchamuga_vaathiyam_358_454.jpg";
import tutariImage from "../../assets/instruments/Tutari_358_454.jpg";
import paraiImage from "../../assets/instruments/Parai_358_454.jpg";
import thudiImage from "../../assets/instruments/thudi.png"
import nedunthaaraiImage from "../../assets/instruments/Nedunthaarai.png"

const instruments = {
  yal: {
    title: "THE YĀL HARP",
    subtitle: "A CURVED STRING INSTRUMENT BUILT IN THE SHAPE OF AN ANIMAL",
    image: yalImage,
    button: "LISTEN TO THE SAGA",

    details: [
      "The Yāl does not have a fretboard; each string, when plucked, produces a fixed pitch based on its length, tension, and material.",

      "The wooden bridge, which holds the strings, transmits vibrations to the resonator.",

      "The body of the Yāl is hollowed out, often from jackfruit or sandalwood, acting as a soundbox that amplifies the vibrations.",

      "Unlike later Indian string instruments, the Yāl produces a clean, ringing tone with a distinctive harp-like quality.",

      "The fan-like arrangement of strings allows for both melodic and harmonic playing.",

      "The overall volume of the sound tends to be very low.",
    ],
  },


  kinnaram: {
    title: "THE KINNARAM",
    subtitle: "AN ANCIENT BOWED STRING INSTRUMENT",
    image: kinnaramImage,
    button: "EXPLORE THE SOUND",

    details: [
      "The Kinnaram is an ancient bowed string instrument associated with traditional musical practices.",

      "Its distinctive structure produces a deep and expressive tonal character.",

      "The instrument has important connections with indigenous and tribal musical traditions.",

      "Its sound is shaped by the relationship between the bow, strings, and resonating body.",
    ],
  },


  panchamuga_vaathiyam: {
    title: "PANCHAMUGA VAATHIYAM",
    subtitle: "A FIVE-FACED RHYTHMIC INSTRUMENT",
    image: panchamugaImage,
    button: "LISTEN TO THE RHYTHM",

    details: [
      "The Panchamuga Vaathiyam is known for its distinctive multiple playing surfaces.",

      "Its construction allows for a variety of rhythmic and tonal expressions.",

      "The instrument has strong connections with ceremonial and cultural traditions.",

      "Different surfaces can create different tonal characteristics during performance.",
    ],
  },


  tutari: {
    title: "THE TUTARI",
    subtitle: "A CURVED BRASS WIND INSTRUMENT",
    image: tutariImage,
    button: "HEAR THE CALL",

    details: [
      "The Tutari is a traditional curved brass wind instrument.",

      "It produces a powerful and distinctive ceremonial sound.",

      "Historically, it has been used during celebrations and important announcements.",

      "Its curved form makes it one of the visually recognisable traditional instruments.",
    ],
  },


  parai: {
    title: "THE PARAI",
    subtitle: "AN ANCIENT FRAME DRUM OF TAMIL CULTURE",
    image: paraiImage,
    button: "FEEL THE RHYTHM",

    details: [
      "The Parai is one of the oldest percussion instruments associated with Tamil culture.",

      "It has historically been used for communication, ceremonies, and performance.",

      "The instrument produces powerful rhythmic patterns when played with sticks.",

      "Today, the Parai continues to represent cultural identity, expression, and collective memory.",
    ],
  },
  thudi: {
    title: "THE THUDI",
    subtitle: "A TRADITIONAL MUSICAL INSTRUMENT",
        image:thudiImage,
    button: "LISTEN TO THE THUDI",

    details: [
      "Explore the sound of the Thudi.",
      "Learn about the Thudi's construction and playing tradition.",
      "Discover the Thudi's place in the ROOTED instrument collection.",
    ],
  },
  nedunthaarai: {
    title: "THE NEDUNTHAARAI",
    subtitle: "A TRADITIONAL MUSICAL INSTRUMENT",
        image:nedunthaaraiImage,
    button: "LISTEN TO NEDUNTHAARAI",
    details: [
      "Explore the sound of the Nedunthaarai.",
      "Learn about the Nedunthaarai's construction and playing tradition.",
      "Discover the Nedunthaarai's place in the ROOTED instrument collection.",
    ],
  },
};

const instrumentImages = {
  yal: yalImage,
  kinnaram: kinnaramImage,
  panchamuga_vaathiyam: panchamugaImage,
  tutari: tutariImage,
  parai: paraiImage,
  thudi:thudiImage,
  nedunthaarai:nedunthaaraiImage,
};

const instrumentSoundCounts = {
  yal: 3,
  kinnaram: 2,
};

let razorpayCheckoutPromise = null;

const getPurchaseStorageKey = (slug, soundNumber) =>
  `rooted.music.purchase:${slug}:${soundNumber}`;

function readApiPayload(response, fallbackMessage) {
  return response.json().catch(() => ({})).then((payload) => {
    if (!response.ok) {
      throw new Error(payload.message || fallbackMessage);
    }
    return payload;
  });
}

function loadRazorpayCheckout() {
  if (typeof window.Razorpay === "function") return Promise.resolve();
  if (razorpayCheckoutPromise) return razorpayCheckoutPromise;

  razorpayCheckoutPromise = new Promise((resolve, reject) => {
    let script = document.querySelector("script[data-rooted-razorpay]");
    if (!script) {
      script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.async = true;
      script.dataset.rootedRazorpay = "true";
    }

    script.addEventListener("load", () => {
      if (typeof window.Razorpay === "function") {
        resolve();
        return;
      }
      script.remove();
      razorpayCheckoutPromise = null;
      reject(new Error("Secure checkout could not be loaded."));
    }, { once: true });
    script.addEventListener("error", () => {
      script.remove();
      razorpayCheckoutPromise = null;
      reject(new Error("Secure checkout could not be loaded."));
    }, { once: true });

    if (!script.isConnected) document.head.appendChild(script);
  });

  return razorpayCheckoutPromise;
}

function formatPrice(amountPaise, currency) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(amountPaise / 100);
}


function InstrumentDetails() {

  /* GET :slug FROM URL */
  const { slug } = useParams();

  /* CONVERT URL TO LOWERCASE */
  const instrumentSlug = slug?.toLowerCase();

  const fallbackInstrument = instruments[instrumentSlug];
  const catalogInstrument = useCatalogData(
    instrumentSlug
      ? `/api/catalog/instruments/${encodeURIComponent(instrumentSlug)}`
      : null,
    fallbackInstrument,
  );
  const instrument = catalogInstrument
    ? {
        ...catalogInstrument,
        image:
          instrumentImages[instrumentSlug] || fallbackInstrument?.image || null,
        button: catalogInstrument.actionLabel || catalogInstrument.button,
      }
    : undefined;

  const audioRef = useRef(null);
  const soundCount = instrumentSoundCounts[instrumentSlug] || 1;
  const [soundSelection, setSoundSelection] = useState(null);
  const selectedSound =
    soundSelection?.slug === instrumentSlug
      ? Math.min(soundSelection.number, soundCount)
      : 1;
  const audioFilename = instrumentSlug
    ? `${instrumentSlug}${soundCount > 1 && selectedSound > 1 ? `-${selectedSound}` : ""}.mp3`
    : null;
  const audioUrl = audioFilename
    ? `${import.meta.env.BASE_URL}music/${audioFilename}`
    : null;
  const [playback, setPlayback] = useState({
    audioUrl: null,
    isPlaying: false,
    error: false,
  });
  const [trackAvailability, setTrackAvailability] = useState({
    audioUrl: null,
    available: false,
  });
  const [purchaseModalOpen, setPurchaseModalOpen] = useState(false);
  const [purchaseEmail, setPurchaseEmail] = useState("");
  const [purchaseBusy, setPurchaseBusy] = useState(false);
  const [downloadBusy, setDownloadBusy] = useState(false);
  const [purchaseError, setPurchaseError] = useState("");
  const [purchaseMessage, setPurchaseMessage] = useState("");
  const [demoStage, setDemoStage] = useState(null);
  const [trackPriceLookup, setTrackPriceLookup] = useState({
    key: null,
    value: null,
    loading: false,
    error: "",
  });
  const [purchase, setPurchase] = useState(null);
  const purchaseTokenRef = useRef(null);
  const paymentCallbackReceivedRef = useRef(false);
  const purchaseStorageKey = getPurchaseStorageKey(instrumentSlug, selectedSound);
  const trackPrice = trackPriceLookup.key === purchaseStorageKey ? trackPriceLookup.value : null;
  const trackPriceLoading = trackPriceLookup.key !== purchaseStorageKey || trackPriceLookup.loading;
  const isPlaying = playback.audioUrl === audioUrl && playback.isPlaying;
  const audioError = playback.audioUrl === audioUrl && playback.error;
  const canDownload =
    trackAvailability.audioUrl === audioUrl && trackAvailability.available;
  const checkingDownload = trackAvailability.audioUrl !== audioUrl;

  useEffect(() => {
    if (!audioUrl) {
      return undefined;
    }

    const audio = new Audio(audioUrl);
    audio.preload = "none";
    audioRef.current = audio;

    const handlePlay = () => {
      setPlayback({ audioUrl, isPlaying: true, error: false });
    };
    const handlePause = () =>
      setPlayback({ audioUrl, isPlaying: false, error: false });
    const handleEnded = () =>
      setPlayback({ audioUrl, isPlaying: false, error: false });
    const handleError = () => {
      setPlayback({ audioUrl, isPlaying: false, error: true });
    };

    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("error", handleError);

    return () => {
      audio.pause();
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("ended", handleEnded);
      audio.removeEventListener("error", handleError);
      audioRef.current = null;
    };
  }, [audioUrl]);

  useEffect(() => {
    if (!purchaseModalOpen || !instrumentSlug) return undefined;

    const controller = new AbortController();

    const params = new URLSearchParams({
      instrumentSlug,
      soundNumber: String(selectedSound),
    });
    fetch(`/api/music/tracks?${params}`, { signal: controller.signal })
      .then((response) => readApiPayload(response, "This track is not available for purchase yet."))
      .then((payload) => setTrackPriceLookup({
        key: purchaseStorageKey,
        value: payload,
        loading: false,
        error: "",
      }))
      .catch((error) => {
        if (error.name !== "AbortError") {
          setTrackPriceLookup({
            key: purchaseStorageKey,
            value: null,
            loading: false,
            error: error.message,
          });
          setPurchaseError(error.message);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setTrackPriceLookup((current) => current.key === purchaseStorageKey
            ? { ...current, loading: false }
            : current);
        }
      });

    return () => controller.abort();
  }, [instrumentSlug, purchaseModalOpen, purchaseStorageKey, selectedSound]);

  useEffect(() => {
    if (!audioUrl) {
      return undefined;
    }

    const controller = new AbortController();

    fetch(audioUrl, { method: "HEAD", signal: controller.signal })
      .then((response) => {
        setTrackAvailability({ audioUrl, available: response.ok });
      })
      .catch((error) => {
        if (error.name !== "AbortError") {
          setTrackAvailability({ audioUrl, available: false });
        }
      });

    return () => controller.abort();
  }, [audioUrl]);

  const toggleAudio = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      setPlayback({ audioUrl, isPlaying: false, error: false });
      try {
        await audio.play();
      } catch {
        setPlayback({ audioUrl, isPlaying: false, error: true });
      }
    } else {
      audio.pause();
    }
  };

  const chooseSound = (soundNumber) => {
    if (soundNumber === selectedSound) return;

    audioRef.current?.pause();
    setPlayback({ audioUrl: null, isPlaying: false, error: false });
    setSoundSelection({ slug: instrumentSlug, number: soundNumber });
  };

  const savePurchaseSession = (clientToken, order) => {
    purchaseTokenRef.current = clientToken;
    setPurchase(order);
    setPurchaseEmail(order.email || "");
    try {
      window.sessionStorage.setItem(purchaseStorageKey, JSON.stringify({ clientToken, order }));
    } catch {
      // The current page retains the token in memory if session storage is unavailable.
    }
  };

  const openPurchaseForm = () => {
    setPurchaseModalOpen(true);
    setDemoStage(null);
    setPurchaseError("");
    setPurchaseMessage("");
    try {
      const saved = window.sessionStorage.getItem(purchaseStorageKey);
      const savedSession = saved ? JSON.parse(saved) : null;
      if (savedSession?.clientToken && savedSession?.order?.purchaseId) {
        purchaseTokenRef.current = savedSession.clientToken;
        setPurchase(savedSession.order);
        setPurchaseEmail(savedSession.order.email || "");
        fetch(`/api/music/status?purchaseId=${encodeURIComponent(savedSession.order.purchaseId)}`, {
          headers: { "X-Music-Order-Token": savedSession.clientToken },
        })
          .then((response) => readApiPayload(response, "Could not check the purchase status."))
          .then((status) => {
            setPurchase((current) => current ? { ...current, ...status } : status);
            setPurchaseMessage(
              status.status === "PAID"
                ? "Payment confirmed. Your download is ready."
                : status.status === "PENDING"
                  ? (savedSession.order.paymentSubmitted
                    ? "Payment is still being confirmed. Check its status before trying again."
                    : "Your payment is ready to continue checkout.")
                  : "This payment attempt ended. Start a new payment to try again.",
            );
          })
          .catch((error) => setPurchaseError(error.message || "Could not check the purchase status."));
      } else {
        setPurchase(null);
        purchaseTokenRef.current = null;
      }
    } catch {
      // Private browsing may block session storage; the current checkout still works in memory.
    }
  };

  const updatePurchaseStatus = (status) => {
    setPurchase((current) => {
      if (!current) return current;
      const updated = { ...current, ...status };
      try {
        const saved = window.sessionStorage.getItem(purchaseStorageKey);
        const savedSession = saved ? JSON.parse(saved) : null;
        if (savedSession?.clientToken) {
          window.sessionStorage.setItem(
            purchaseStorageKey,
            JSON.stringify({ clientToken: savedSession.clientToken, order: updated }),
          );
        }
      } catch {
        // Keep the in-memory state if session storage is unavailable.
      }
      return updated;
    });
  };

  const getPurchaseStatus = async (purchaseId, clientToken) => {
    const response = await fetch(`/api/music/status?purchaseId=${encodeURIComponent(purchaseId)}`, {
      headers: { "X-Music-Order-Token": clientToken },
    });
    return readApiPayload(response, "Could not check the payment status.");
  };

  const waitForPaymentConfirmation = async (purchaseId, clientToken) => {
    for (let attempt = 0; attempt < 15; attempt += 1) {
      await new Promise((resolve) => window.setTimeout(resolve, 1500));
      const status = await getPurchaseStatus(purchaseId, clientToken);
      updatePurchaseStatus(status);
      if (["PAID", "FAILED", "CANCELLED"].includes(status.status)) return status;
    }
    return null;
  };

  const downloadPurchasedMusic = async () => {
    if (!purchase?.downloadable || !purchaseTokenRef.current) return;
    setDownloadBusy(true);
    setPurchaseError("");
    try {
      const response = await fetch("/api/music/downloads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Music-Order-Token": purchaseTokenRef.current,
        },
        body: JSON.stringify({ purchaseId: purchase.purchaseId }),
      });
      if (!response.ok) {
        const payload = await response.json().catch(() => ({}));
        throw new Error(payload.message || "The download could not be started.");
      }
      const url = URL.createObjectURL(await response.blob());
      const link = document.createElement("a");
      link.href = url;
      link.download = purchase.filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
      setPurchaseMessage("Your download has started.");
    } catch (error) {
      setPurchaseError(error.message || "The download could not be started.");
    } finally {
      setDownloadBusy(false);
    }
  };

  const openCheckout = async (order, clientToken) => {
    await loadRazorpayCheckout();
    paymentCallbackReceivedRef.current = false;
    const checkout = new window.Razorpay({
      key: order.keyId,
      amount: order.amount,
      currency: order.currency,
      name: "ROOTED",
      description: order.title,
      order_id: order.razorpayOrderId,
      prefill: { email: order.email },
      notes: { instrument: instrumentSlug, sound: String(selectedSound) },
      theme: { color: "#64312d" },
      handler: async (checkoutResult) => {
        paymentCallbackReceivedRef.current = true;
        updatePurchaseStatus({ paymentSubmitted: true });
        setPurchaseError("");
        setPurchaseMessage("Verifying your payment securely…");
        try {
          const response = await fetch("/api/music/verify", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "X-Music-Order-Token": clientToken,
            },
            body: JSON.stringify({
              purchaseId: order.purchaseId,
              razorpayOrderId: checkoutResult.razorpay_order_id,
              razorpayPaymentId: checkoutResult.razorpay_payment_id,
              razorpaySignature: checkoutResult.razorpay_signature,
            }),
          });
          const verified = await readApiPayload(response, "We could not verify this payment yet.");
          updatePurchaseStatus(verified);
          if (verified.status === "PAID" && verified.downloadable) {
            setPurchaseMessage("Payment confirmed. Your download is ready.");
            return;
          }
          setPurchaseMessage("Payment received. Waiting for Razorpay to confirm capture…");
          const finalStatus = await waitForPaymentConfirmation(order.purchaseId, clientToken);
          if (finalStatus?.status === "PAID" && finalStatus.downloadable) {
            setPurchaseMessage("Payment confirmed. Your download is ready.");
          } else if (finalStatus?.status === "FAILED") {
            setPurchaseMessage("Payment failed. No download was enabled.");
          } else if (finalStatus?.status === "CANCELLED") {
            setPurchaseMessage("This payment was cancelled. You can try again below.");
          } else {
            setPurchaseMessage("Payment is still being confirmed. Keep this page open and check again shortly.");
          }
        } catch (error) {
          setPurchaseError(error.message || "We could not verify this payment yet.");
          try {
            const finalStatus = await waitForPaymentConfirmation(order.purchaseId, clientToken);
            if (finalStatus?.status === "PAID" && finalStatus.downloadable) {
              setPurchaseError("");
              setPurchaseMessage("Payment confirmed. Your download is ready.");
            } else if (finalStatus?.status === "FAILED") {
              setPurchaseError("");
              setPurchaseMessage("Payment failed. No download was enabled.");
            } else if (finalStatus?.status === "CANCELLED") {
              setPurchaseError("");
              setPurchaseMessage("This payment was cancelled. You can try again below.");
            } else {
              setPurchaseMessage("Payment is still being confirmed. Check the status again shortly.");
            }
          } catch {
            setPurchaseMessage("Payment is still being confirmed. Check the status again shortly.");
          }
        }
      },
      modal: {
        ondismiss: async () => {
          if (paymentCallbackReceivedRef.current) return;
          try {
            const response = await fetch("/api/music/cancel", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                "X-Music-Order-Token": clientToken,
              },
              body: JSON.stringify({ purchaseId: order.purchaseId }),
            });
            const status = await readApiPayload(response, "Could not update the cancelled payment.");
            updatePurchaseStatus(status);
            setPurchaseMessage("Checkout was closed. You can start a new payment when ready.");
          } catch {
            setPurchaseMessage("Checkout was closed. Check the payment status before trying again.");
          }
        },
      },
    });

    checkout.on("payment.failed", async (event) => {
      paymentCallbackReceivedRef.current = true;
      updatePurchaseStatus({ paymentSubmitted: true });
      const paymentId = event?.error?.metadata?.payment_id;
      if (paymentId) {
        try {
          const response = await fetch("/api/music/failure", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "X-Music-Order-Token": clientToken,
            },
            body: JSON.stringify({ purchaseId: order.purchaseId, razorpayPaymentId: paymentId }),
          });
          const status = await readApiPayload(response, "Could not confirm the failed payment.");
          updatePurchaseStatus(status);
        } catch {
          // The signed Razorpay webhook will provide the authoritative failure state.
        }
      }
      setPurchaseMessage("Payment failed. No download was enabled. You can try again.");
    });
    checkout.open();
  };

  const handlePurchaseSubmit = async (event) => {
    event.preventDefault();
    if (purchaseBusy) return;
    setPurchaseBusy(true);
    setPurchaseError("");
    setPurchaseMessage("Saving your order and opening secure checkout…");
    try {
      const clientToken = globalThis.crypto.randomUUID();
      const response = await fetch("/api/music/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": clientToken,
        },
        body: JSON.stringify({
          instrumentSlug,
          soundNumber: selectedSound,
          email: purchaseEmail.trim().toLowerCase(),
        }),
      });
      const order = await readApiPayload(response, "The order could not be created.");
      savePurchaseSession(clientToken, { ...order, downloadable: false, paymentSubmitted: false });
      setPurchaseMessage("Opening Razorpay secure checkout…");
      await openCheckout(order, clientToken);
    } catch (error) {
      setPurchaseMessage("");
      setPurchaseError(error.message || "The order could not be created.");
    } finally {
      setPurchaseBusy(false);
    }
  };

  const retryCheckout = async () => {
    if (!purchase || !purchaseTokenRef.current || purchaseBusy) return;
    setPurchaseBusy(true);
    setPurchaseError("");
    setPurchaseMessage("Opening Razorpay secure checkout…");
    try {
      await openCheckout(purchase, purchaseTokenRef.current);
    } catch (error) {
      setPurchaseError(error.message || "Secure checkout could not be opened.");
    } finally {
      setPurchaseBusy(false);
    }
  };

  const checkPurchaseStatus = async () => {
    if (!purchase || !purchaseTokenRef.current || purchaseBusy) return;
    setPurchaseBusy(true);
    setPurchaseError("");
    setPurchaseMessage("Checking payment status…");
    try {
      const status = await getPurchaseStatus(purchase.purchaseId, purchaseTokenRef.current);
      updatePurchaseStatus(status);
      if (status.status === "PAID" && status.downloadable) {
        setPurchaseMessage("Payment confirmed. Your download is ready.");
      } else if (status.status === "FAILED") {
        setPurchaseMessage("Payment failed. No download was enabled. You can try again.");
      } else if (status.status === "CANCELLED") {
        setPurchaseMessage("This payment was cancelled. You can try again below.");
      } else {
        setPurchaseMessage("Payment is still being confirmed. Check again shortly.");
      }
    } catch (error) {
      setPurchaseError(error.message || "Could not check the payment status.");
      setPurchaseMessage("");
    } finally {
      setPurchaseBusy(false);
    }
  };


  /* NOT FOUND */
  if (!instrument) {
    return (
      <div className="instrument-details-wrapper">
        <Navbar />
        <main className="instrument-not-found">
          <h1>Instrument Not Found</h1>

          <p>
            The requested instrument could not be found.
          </p>
        </main>
        <Footer />
      </div>
    );
  }


  return (
    <div className="instrument-details-wrapper">
      <Navbar />
      <main className="instrument-details-page">

      {/* FULL BACKGROUND IMAGE */}
      <div
        className="instrument-background"
        style={{
          backgroundImage: instrument.image
            ? `url(${instrument.image})`
            : undefined,
        }}
      />

      {/* LIGHT OVERLAY */}
      <div className="instrument-overlay" />


      <div className="instrument-details-container">

        {/* HEADER */}
        <div className="instrument-details-header">

          <p className="instrument-subtitle">
            {instrument.subtitle}
          </p>

          <h1 className="instrument-title">
            {instrument.title}
          </h1>

        </div>


        {/* MAIN CONTENT */}
        <div className="instrument-details-content">

          {/* MAIN IMAGE */}
          <div className="instrument-main-image">

            {instrument.image ? (
              <img
                src={instrument.image}
                alt={instrument.title}
                width="1114"
                height="1412"
                decoding="async"
              />
            ) : (
              <div
                className="instrument-main-image-placeholder"
                role="img"
                aria-label={`${instrument.title} image coming soon`}
              >
                <span>ROOTED COLLECTION</span>
                <strong>{instrument.title}</strong>
                <span>IMAGE COMING SOON</span>
              </div>
            )}

          </div>


          {/* TEXT CONTENT */}
          <div className="instrument-information">

            <ul>
              {instrument.details.map((detail, index) => (
                <li key={index}>
                  {detail}
                </li>
              ))}
            </ul>

            {soundCount > 1 && (
              <div
                className="instrument-sound-selector"
                role="group"
                aria-label={`${instrument.title} sounds`}
              >
                {Array.from({ length: soundCount }, (_, index) => index + 1).map(
                  (soundNumber) => (
                    <button
                      className={`instrument-sound-option${
                        selectedSound === soundNumber ? " is-selected" : ""
                      }`}
                      key={soundNumber}
                      type="button"
                      onClick={() => chooseSound(soundNumber)}
                      aria-pressed={selectedSound === soundNumber}
                    >
                      SOUND {soundNumber}
                    </button>
                  ),
                )}
              </div>
            )}

            <div className="instrument-audio-actions">
              <button
                className="instrument-action-button"
                type="button"
                onClick={toggleAudio}
                aria-label={`${isPlaying ? "Pause" : "Play"} ${instrument.title} music`}
                aria-pressed={isPlaying}
              >
                {isPlaying ? "PAUSE" : instrument.button}
              </button>

              {canDownload ? (
                <button
                  className="instrument-download-button"
                  type="button"
                  onClick={openPurchaseForm}
                  aria-label={`Download ${instrument.title} ${soundCount > 1 ? `sound ${selectedSound}` : "music"}`}
                >
                  {soundCount > 1 ? `DOWNLOAD SOUND ${selectedSound}` : "DOWNLOAD MUSIC"}
                </button>
              ) : (
                <button
                  className="instrument-download-button is-unavailable"
                  type="button"
                  disabled
                  title={
                    checkingDownload
                      ? "Checking for this audio file"
                      : "This audio file is not available yet"
                  }
                >
                  {checkingDownload ? "CHECKING TRACK" : "TRACK UNAVAILABLE"}
                </button>
              )}
            </div>

            {audioError && (
              <p className="instrument-audio-status" role="status">
                Could not play the listening preview. Please try again shortly.
              </p>
            )}

          </div>

        </div>

      </div>

      </main>
      {purchaseModalOpen && (
        <div className="music-purchase-overlay">
          <section
            className="music-purchase-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="music-purchase-title"
          >
            <button
              type="button"
              className="music-purchase-close"
              onClick={() => setPurchaseModalOpen(false)}
              aria-label="Close purchase form"
            >
              ×
            </button>

            <p className="music-purchase-eyebrow">ROOTED MUSIC ARCHIVE</p>
            <h2 id="music-purchase-title">Download this recording</h2>

            {trackPriceLoading ? (
              <p className="music-purchase-status" role="status">Loading track details…</p>
            ) : trackPrice ? (
              <div className="music-purchase-track">
                <strong>{trackPrice.title}</strong>
                <span>{formatPrice(trackPrice.amount, trackPrice.currency)}</span>
              </div>
            ) : null}
            {trackPriceLookup.key === purchaseStorageKey && trackPriceLookup.error && (
              <p className="music-purchase-error" role="alert">{trackPriceLookup.error}</p>
            )}

            {import.meta.env.DEV && !demoStage && (
              <section className="music-demo-panel" aria-label="Client payment demo">
                <p className="music-demo-label">CLIENT DEMO · NO CHARGE</p>
                <p className="music-purchase-status">
                  Walk through sample success and failure screens without opening Razorpay,
                  creating an order, or writing anything to Neon.
                </p>
                <button
                  type="button"
                  className="music-purchase-submit music-demo-secondary"
                  onClick={() => setDemoStage("checkout")}
                >
                  OPEN SAMPLE CHECKOUT
                </button>
              </section>
            )}

            {import.meta.env.DEV && demoStage ? (
              <section className="music-demo-panel" aria-live="polite">
                <p className="music-demo-label">CLIENT DEMO · NO CHARGE</p>
                {demoStage === "checkout" ? (
                  <>
                    <p className="music-purchase-status">
                      Sample checkout for {trackPrice?.title || instrument.title} — {trackPrice
                        ? formatPrice(trackPrice.amount, trackPrice.currency)
                        : "price loading"}.
                    </p>
                    <p className="music-purchase-status">
                      Choose an outcome to preview the next screen. This is a local simulation;
                      it does not call Razorpay or save a purchase.
                    </p>
                    <div className="music-demo-actions">
                      <button
                        type="button"
                        className="music-purchase-submit"
                        onClick={() => setDemoStage("success")}
                      >
                        SIMULATE SUCCESS
                      </button>
                      <button
                        type="button"
                        className="music-purchase-submit music-demo-secondary"
                        onClick={() => setDemoStage("failure")}
                      >
                        SIMULATE FAILURE
                      </button>
                    </div>
                  </>
                ) : demoStage === "success" ? (
                  <>
                    <p className="music-demo-result">Demo payment succeeded</p>
                    <p className="music-purchase-status">
                      In the real flow, ROOTED verifies payment and unlocks the full recording
                      after capture. This demo creates no paid order; only the public preview is
                      available here.
                    </p>
                    {audioUrl && (
                      <a
                        className="music-purchase-submit"
                        href={audioUrl}
                        download={audioFilename}
                      >
                        DOWNLOAD DEMO PREVIEW
                      </a>
                    )}
                    <button
                      type="button"
                      className="music-purchase-submit music-demo-secondary"
                      onClick={() => setDemoStage("failure")}
                    >
                      SHOW FAILURE RESULT
                    </button>
                  </>
                ) : (
                  <>
                    <p className="music-demo-result music-demo-failure">Demo payment failed</p>
                    <p className="music-purchase-status">
                      The full recording stays locked in this sample failure path. No order was
                      stored and no payment was made.
                    </p>
                    <button
                      type="button"
                      className="music-purchase-submit"
                      onClick={() => setDemoStage("success")}
                    >
                      SHOW SUCCESS RESULT
                    </button>
                  </>
                )}
                <button
                  type="button"
                  className="music-purchase-submit music-demo-secondary"
                  onClick={() => setDemoStage(null)}
                >
                  BACK TO PAYMENT OPTIONS
                </button>
              </section>
            ) : demoStage ? null : purchase?.status === "PAID" && purchase.downloadable ? (
              <div className="music-purchase-success">
                <p className="music-purchase-status" role="status">
                  {purchaseMessage || "Payment confirmed. Your download is ready."}
                </p>
                <button
                  type="button"
                  className="music-purchase-submit"
                  onClick={downloadPurchasedMusic}
                  disabled={downloadBusy}
                >
                  {downloadBusy ? "PREPARING DOWNLOAD…" : "DOWNLOAD PURCHASED TRACK"}
                </button>
              </div>
            ) : purchase?.status === "PENDING" && purchase.razorpayOrderId ? (
              <div className="music-purchase-pending">
                <p className="music-purchase-status" role="status">
                  {purchaseMessage || (purchase.paymentSubmitted
                    ? "Your payment is waiting for confirmation."
                    : "Your payment is ready to continue.")}
                </p>
                <button
                  type="button"
                  className="music-purchase-submit"
                  onClick={purchase.paymentSubmitted ? checkPurchaseStatus : retryCheckout}
                  disabled={purchaseBusy}
                >
                  {purchaseBusy
                    ? (purchase.paymentSubmitted ? "CHECKING STATUS…" : "OPENING CHECKOUT…")
                    : (purchase.paymentSubmitted ? "CHECK PAYMENT STATUS" : "CONTINUE PAYMENT")}
                </button>
              </div>
            ) : purchase?.status === "PAID" ? (
              <p className="music-purchase-status" role="status">
                Download access has expired. Please contact ROOTED for help.
              </p>
            ) : (
              <form className="music-purchase-form" onSubmit={handlePurchaseSubmit}>
                <label htmlFor="music-download-email">Email address</label>
                <input
                  id="music-download-email"
                  type="email"
                  autoComplete="email"
                  maxLength={254}
                  required
                  value={purchaseEmail}
                  onChange={(event) => setPurchaseEmail(event.target.value)}
                  disabled={purchaseBusy}
                  placeholder="you@example.com"
                />
                <p className="music-purchase-privacy">
                  We store your email with this selected sound and its order and payment status so you can receive the recording.
                  Payment details are verified by ROOTED’s server; Razorpay handles checkout.
                </p>
                <p className="music-purchase-note">
                  Razorpay Test Mode cannot complete a UPI QR scan in your bank app. Use the local
                  client demo above, or choose a supported Razorpay test payment method.
                </p>
                {purchaseMessage && (
                  <p className="music-purchase-status" role="status">{purchaseMessage}</p>
                )}
                <button
                  type="submit"
                  className="music-purchase-submit"
                  disabled={purchaseBusy || trackPriceLoading || !trackPrice}
                >
                  {purchaseBusy ? "PREPARING SECURE CHECKOUT…" : "CONTINUE TO PAYMENT"}
                </button>
              </form>
            )}

            {purchaseError && (
              <p className="music-purchase-error" role="alert">{purchaseError}</p>
            )}
            <p className="music-purchase-note">
              Listening preview: 30 seconds. Purchased downloads are available for 24 hours after payment confirmation.
            </p>
          </section>
        </div>
      )}
      <Footer />
    </div>
  );
}


export default InstrumentDetails;
