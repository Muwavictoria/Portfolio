"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { LocationEditIcon, Mail, Phone } from "lucide-react"
import ContactItem from "./ContactItem"

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-5xl mx-auto space-y-12">

        {/* Title */}
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold">
            Let’s Work Together
          </h2>
          <p className="text-muted-foreground">
            Have a project or opportunity? Let’s talk.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">

          {/* Contact Details */}
          <Card>
            <CardContent className="p-6 space-y-4">
              <h3 className="font-semibold text-lg">Contact Details</h3>
             
              <ContactItem
              icon= {Mail}
              title="Email"
              value ="victoriamuwanguzi19@gmail.com"
              />
              <ContactItem
              icon= {Phone}
              title="Phone"
              value ="+256 755 512 028"
              />
              <ContactItem
              icon= {LocationEditIcon}
              title="Location"
              value ="Kampala, Uganda"
              />

             
            </CardContent>
          </Card>

          {/* Contact Form */}
          <Card>
            <CardContent className="p-6 space-y-4">
              <Input placeholder="Your Name" title="" />
              <Input placeholder="Your Email" type="email" />
              <Textarea placeholder="Your Message" />
              <Button className="w-md">Send Message</Button>
            </CardContent>
          </Card>

        </div>
      </div>
    </section>
  )
}
