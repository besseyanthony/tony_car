"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { MapPin, Phone, Clock, Mail } from "lucide-react";
import { brand } from "@/lib/brand";
import { contactSchema, type ContactFormData } from "@/lib/validations/booking";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function ContactPage() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitSuccessful },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = () => {
    reset();
  };

  return (
    <main id="main-content">
      <div className="border-b border-slate-100 bg-light py-12">
        <div className="mx-auto max-w-container px-4 text-center lg:px-8">
          <h1 className="text-3xl font-bold text-navy lg:text-4xl">Contact Us</h1>
          <p className="mt-3 text-slate-500">
            We&apos;re here to help 24/7. Reach out anytime.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-container px-4 py-12 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-xl font-bold text-navy">Get in Touch</h2>
            <div className="mt-6 space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10">
                  <Phone className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <p className="font-semibold text-navy">Phone</p>
                  <a href={brand.phoneHref} className="text-accent hover:underline">
                    {brand.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10">
                  <Mail className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <p className="font-semibold text-navy">Email</p>
                  <a href={`mailto:${brand.email}`} className="text-accent hover:underline">
                    {brand.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10">
                  <Clock className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <p className="font-semibold text-navy">Support Hours</p>
                  <p className="text-slate-500">{brand.supportHours}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10">
                  <MapPin className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <p className="font-semibold text-navy">Headquarters</p>
                  <p className="text-slate-500">14 Independence Ave, Ridge, Accra, Ghana</p>
                </div>
              </div>
            </div>

            <div className="mt-8 aspect-video overflow-hidden rounded-2xl bg-slate-100">
              <div className="flex h-full items-center justify-center text-slate-400">
                <MapPin className="mr-2 h-6 w-6" />
                Map placeholder
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card lg:p-8"
          >
            <h2 className="text-xl font-bold text-navy">Send a Message</h2>
            <p className="mt-1 text-sm text-slate-500">
              We&apos;ll never share your info with third parties.
            </p>

            <div className="mt-6 space-y-4">
              <div>
                <Label htmlFor="name">Name</Label>
                <Input id="name" {...register("name")} />
                {errors.name && (
                  <p className="mt-1 text-xs text-red-500" role="alert">
                    {errors.name.message}
                  </p>
                )}
              </div>
              <div>
                <Label htmlFor="contact-email">Email</Label>
                <Input id="contact-email" type="email" {...register("email")} />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-500" role="alert">
                    {errors.email.message}
                  </p>
                )}
              </div>
              <div>
                <Label htmlFor="contact-phone">Phone (optional)</Label>
                <Input id="contact-phone" type="tel" {...register("phone")} />
              </div>
              <div>
                <Label htmlFor="subject">Subject</Label>
                <Input id="subject" {...register("subject")} />
                {errors.subject && (
                  <p className="mt-1 text-xs text-red-500" role="alert">
                    {errors.subject.message}
                  </p>
                )}
              </div>
              <div>
                <Label htmlFor="message">Message</Label>
                <Textarea id="message" {...register("message")} />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-500" role="alert">
                    {errors.message.message}
                  </p>
                )}
              </div>
            </div>

            {isSubmitSuccessful ? (
              <p className="mt-6 text-center text-sm text-emerald-600" role="status">
                Message sent! We&apos;ll get back to you within 24 hours.
              </p>
            ) : (
              <Button type="submit" className="mt-6 w-full">
                Send Message
              </Button>
            )}
          </form>
        </div>
      </div>
    </main>
  );
}
