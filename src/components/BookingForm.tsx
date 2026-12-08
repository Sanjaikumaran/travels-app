"use client";
import { useState } from "react";

export default function BookingForm() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [service, setService] = useState("Acting Driver");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    const form = new FormData(e.currentTarget);
    const data = Object.fromEntries(form.entries());
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (!response.ok)
        throw new Error(result.error || "Unable to submit your enquiry.");
      const lines = [
        "Hello SK Acting Driver Service, I would like to enquire about a booking.",
        `Name: ${data.customerName}`,
        `Phone: ${data.phone}`,
        `Service: ${data.serviceType}`,
        `Trip: ${data.travelType || "Not specified"}`,
        `Pickup: ${data.pickupLocation}`,
        `Drop: ${data.dropLocation || "Not specified"}`,
        `Start: ${data.startDate} ${data.pickupTime}`,
        `End date: ${data.endDate || "Not specified"}`,
        `Car: ${[data.carBrand, data.carModel].filter(Boolean).join(" ") || "Not specified"}`,
        `Transmission: ${data.transmission || "Not specified"}`,
        `Remarks: ${data.remarks || "None"}`,
        `Enquiry reference: ${result.id}`,
      ];
      const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918531844300";
      setMessage(
        "Your enquiry was saved. WhatsApp will open with your booking details.",
      );
      window.location.href = `https://wa.me/${number}?text=${encodeURIComponent(lines.join("\n"))}`;
      e?.currentTarget?.reset();
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }
  return (
    <form className="card grid-form" onSubmit={submit}>
      <div className="field">
        <label>Your name *</label>
        <input name="customerName" required minLength={2} maxLength={100} />
      </div>
      <div className="field">
        <label>Phone number *</label>
        <input name="phone" required type="tel" maxLength={20} />
      </div>
      <div className="field">
        <label>Email (optional)</label>
        <input name="email" type="email" />
      </div>
      <div className="field">
        <label>Service *</label>
        <select
          name="serviceType"
          value={service}
          onChange={(e) => setService(e.target.value)}
        >
          <option>Acting Driver</option>
          <option>Travels</option>
        </select>
      </div>
      <div className="field">
        <label>Travel type</label>
        <select name="travelType">
          <option value="">Select type</option>
          <option>Local</option>
          <option>Outstation</option>
          <option>One-way</option>
          <option>Round trip</option>
          <option>Hourly</option>
          <option>Full day</option>
          <option>Airport / Railway</option>
        </select>
      </div>
      <div className="field">
        <label>Pickup location *</label>
        <input name="pickupLocation" required maxLength={250} />
      </div>
      <div className="field">
        <label>Drop location</label>
        <input name="dropLocation" maxLength={250} />
      </div>
      <div className="field">
        <label>Start date *</label>
        <input
          name="startDate"
          type="date"
          required
          min={new Date().toISOString().slice(0, 10)}
        />
      </div>
      <div className="field">
        <label>Pickup time *</label>
        <input name="pickupTime" type="time" required />
      </div>
      <div className="field">
        <label>End / return date</label>
        <input name="endDate" type="date" />
      </div>
      {service === "Acting Driver" && (
        <>
          <div className="field">
            <label>Your car brand</label>
            <input name="carBrand" placeholder="e.g. Hyundai" />
          </div>
          <div className="field">
            <label>Car model</label>
            <input name="carModel" placeholder="e.g. Creta" />
          </div>
          <div className="field">
            <label>Transmission</label>
            <select name="transmission">
              <option value="">Select</option>
              <option>Manual</option>
              <option>Automatic</option>
            </select>
          </div>
        </>
      )}
      <div className="field full">
        <label>Remarks / special requirements</label>
        <textarea
          name="remarks"
          rows={4}
          maxLength={2000}
          placeholder="Passengers, stops, luggage, return details or other requirements..."
        />
      </div>
      <div className="full">
        <button className="btn btn-primary" disabled={loading} type="submit">
          {loading
            ? "Submitting..."
            : "Submit enquiry & continue to WhatsApp →"}
        </button>
        <p className="muted" style={{ fontSize: ".82rem" }}>
          Your details are used to respond to this enquiry. Please do not enter
          payment details or sensitive personal information.
        </p>
        {message && (
          <p role="status" style={{ fontWeight: 700 }}>
            {message}
          </p>
        )}
      </div>
    </form>
  );
}
