"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import Button from "@/components/Button";

const destinations = ["Bali Island Escape", "Santorini Sunrise", "Iceland Adventure", "Tokyo Explorer"];

type FormState = {
    name: string;
    email: string;
    phone: string;
    destination: string;
    message: string;
};

const initialState: FormState = {
    name: "",
    email: "",
    phone: "",
    destination: "Bali Island Escape",
    message: "",
};

export default function ContactSection() {
    const [form, setForm] = useState<FormState>(initialState);
    const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
    const [submitted, setSubmitted] = useState(false);

    const validate = (values: FormState) => {
        const newErrors: Partial<Record<keyof FormState, string>> = {};
        if (!values.name.trim()) newErrors.name = "Please enter your name.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) newErrors.email = "Enter a valid email address.";
        if (!/^[0-9()+\s-]{7,20}$/.test(values.phone)) newErrors.phone = "Enter a valid phone number.";
        if (!values.message.trim()) newErrors.message = "Tell us what you're interested in.";
        return newErrors;
    };

    const handleChange = (field: keyof FormState) => (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setForm((current) => ({ ...current, [field]: event.target.value }));
        setErrors((current) => ({ ...current, [field]: undefined }));
    };

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const validation = validate(form);
        setErrors(validation);
        if (Object.keys(validation).length === 0) {
            setSubmitted(true);
            setForm(initialState);
        }
    };

    return (
        <section aria-labelledby="contact-heading" className="rounded-[2rem] bg-white p-8 shadow-soft sm:p-12">
            <div className="mb-10 text-center">
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brand">Get in touch</p>
                <h2 id="contact-heading" className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                    Ready to plan your next adventure?
                </h2>
                <p className="mt-4 text-slate-600 leading-7">
                    Send us your travel preferences and we’ll create a custom itinerary with the best rates.
                </p>
            </div>
            <form onSubmit={handleSubmit} noValidate className="grid gap-6 sm:grid-cols-2">
                <label className="space-y-2">
                    <span className="text-sm font-medium text-slate-700">Name</span>
                    <input
                        type="text"
                        value={form.name}
                        onChange={handleChange("name")}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "name-error" : undefined}
                        className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/10"
                    />
                    {errors.name ? <p id="name-error" className="text-sm text-rose-600">{errors.name}</p> : null}
                </label>
                <label className="space-y-2">
                    <span className="text-sm font-medium text-slate-700">Email</span>
                    <input
                        type="email"
                        value={form.email}
                        onChange={handleChange("email")}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "email-error" : undefined}
                        className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/10"
                    />
                    {errors.email ? <p id="email-error" className="text-sm text-rose-600">{errors.email}</p> : null}
                </label>
                <label className="space-y-2">
                    <span className="text-sm font-medium text-slate-700">Phone</span>
                    <input
                        type="tel"
                        value={form.phone}
                        onChange={handleChange("phone")}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? "phone-error" : undefined}
                        className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/10"
                    />
                    {errors.phone ? <p id="phone-error" className="text-sm text-rose-600">{errors.phone}</p> : null}
                </label>
                <label className="space-y-2">
                    <span className="text-sm font-medium text-slate-700">Destination interest</span>
                    <select
                        value={form.destination}
                        onChange={handleChange("destination")}
                        className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/10"
                    >
                        {destinations.map((option) => (
                            <option key={option} value={option}>
                                {option}
                            </option>
                        ))}
                    </select>
                </label>
                <label className="sm:col-span-2 space-y-2">
                    <span className="text-sm font-medium text-slate-700">Message</span>
                    <textarea
                        rows={5}
                        value={form.message}
                        onChange={handleChange("message")}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? "message-error" : undefined}
                        className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/10"
                    />
                    {errors.message ? <p id="message-error" className="text-sm text-rose-600">{errors.message}</p> : null}
                </label>
                <div className="sm:col-span-2 flex flex-col items-start gap-4">
                    <Button type="submit" className="w-full sm:w-auto">
                        Send message
                    </Button>
                    {submitted ? <p className="text-sm text-brand">Thanks! Your message has been received.</p> : null}
                </div>
            </form>
        </section>
    );
}
