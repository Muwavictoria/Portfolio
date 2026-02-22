"use client";

import { MapPin, Mail, Phone } from "lucide-react";
import ContactItem from "./ContactItem";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function Contact() {
  return (
    <section id="contact" className="relative py-24">
      <div className="section-shell">
        <div className="mx-auto max-w-5xl space-y-12">
          <div className="space-y-4 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Collaboration
            </p>
            <h2 className="heading-balance text-3xl font-semibold md:text-5xl">
              Let&apos;s Work Together
            </h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              Have a product idea, technical challenge, or open role? Send a message and
              I will get back to you.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-2">
            <Card className="surface-glass rounded-3xl border-0 transition duration-300 hover:-translate-y-1">
              <CardContent className="space-y-5 p-7">
                <h3 className="text-xl font-semibold">Contact Details</h3>

                <ContactItem
                  icon={Mail}
                  title="Email"
                  value="victoriamuwanguzi19@gmail.com"
                />
                <ContactItem icon={Phone} title="Phone" value="+256 755 512 028" />
                <ContactItem icon={MapPin} title="Location" value="Kampala, Uganda" />

                <p className="text-sm text-muted-foreground">
                  Prefer email for project inquiries. Typical response time is within 24-48
                  hours.
                </p>
              </CardContent>
            </Card>

            <Card className="surface-glass rounded-3xl border-0 transition duration-300 hover:-translate-y-1">
              <CardContent className="space-y-4 p-7">
                <Input placeholder="Your Name" />
                <Input placeholder="Your Email" type="email" />
                <Textarea placeholder="Tell me about your project" className="min-h-32" />
                <Button className="w-full rounded-full" size="lg">
                  Send Message
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
