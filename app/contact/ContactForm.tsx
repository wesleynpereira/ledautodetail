"use client";

import { useState } from "react";
import { business } from "@/data/business";

const vehicleTypes = ["Car", "SUV / Truck / Van", "Boat", "Aircraft", "Other"];
const serviceOptions = ["Wash & Wax", "Paint Correction", "Interior Detailing", "Ceramic Coating", "Boat/Aircraft Detailing", "Not Sure Yet"];

export function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    vehicleType: vehicleTypes[0],
    service: serviceOptions[0],
    message: "",
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`New quote request from ${form.name || "website visitor"}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nPhone: ${form.phone}\nVehicle type: ${form.vehicleType}\nService requested: ${form.service}\n\nMessage:\n${form.message}`
    );
    window.location.href = `mailto:${business.email}?subject=${subject}&body=${body}`;
  }

  return (
    <form onSubmit={handleSubmit} className="card space-y-5">
      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-silver">
          Full name
        </label>
        <input
          id="name"
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full rounded-md border border-white/10 bg-carbon px-4 py-2.5 text-white placeholder:text-steel/60 focus:border-cyan focus:outline-none"
          placeholder="Jane Smith"
        />
      </div>

      <div>
        <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-silver">
          Phone number
        </label>
        <input
          id="phone"
          type="tel"
          required
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className="w-full rounded-md border border-white/10 bg-carbon px-4 py-2.5 text-white placeholder:text-steel/60 focus:border-cyan focus:outline-none"
          placeholder="(203) 555-0100"
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="vehicleType" className="mb-1.5 block text-sm font-medium text-silver">
            Vehicle type
          </label>
          <select
            id="vehicleType"
            value={form.vehicleType}
            onChange={(e) => setForm({ ...form, vehicleType: e.target.value })}
            className="w-full rounded-md border border-white/10 bg-carbon px-4 py-2.5 text-white focus:border-cyan focus:outline-none"
          >
            {vehicleTypes.map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="service" className="mb-1.5 block text-sm font-medium text-silver">
            Service desired
          </label>
          <select
            id="service"
            value={form.service}
            onChange={(e) => setForm({ ...form, service: e.target.value })}
            className="w-full rounded-md border border-white/10 bg-carbon px-4 py-2.5 text-white focus:border-cyan focus:outline-none"
          >
            {serviceOptions.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-silver">
          Message
        </label>
        <textarea
          id="message"
          rows={4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="w-full rounded-md border border-white/10 bg-carbon px-4 py-2.5 text-white placeholder:text-steel/60 focus:border-cyan focus:outline-none"
          placeholder="Tell us about your vehicle and what you're looking for..."
        />
      </div>

      <button type="submit" className="btn-primary w-full">
        Send Request
      </button>
      <p className="text-xs text-steel">
        This form opens your email client with your request pre-filled. Prefer to talk now? Call{" "}
        <a href={business.phoneHref} className="text-cyan hover:underline">
          {business.phoneDisplay}
        </a>
        .
      </p>
    </form>
  );
}
