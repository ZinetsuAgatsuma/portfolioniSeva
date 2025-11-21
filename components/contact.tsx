import React from "react";
import {Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
export default function Contact(){
    return(
         <section id="contact" className="contact">
    <div className="section-box">
      <h2 className="section-title">Contact</h2>
      <div className="section-line"></div>
      <div className="contact-wrapper">
        <form className="contact-form">
            <Label>Full name</Label>
            <Input placeholder="Enter your name"/>
          <button type="submit">Send Message</button>
        </form>

        {/* <div class="contact-info">
          <h3>Call me</h3>
          <p class="note">Call me for more info Mon–Fri 8am to 5pm</p>
          <div class="info-row">
            <img src="phone-call.png" alt="Phone" class="icon" />
            <span>+639 055 422 952</span>
          </div>
          <div class="info-row">
            <img src="email.png" alt="Gmail" class="icon" />
            <span>sevajustine@gmail.com</span>
          </div>
          <div class="info-row">
            <img src="facebook (1).png" alt="Facebook" class="icon" />
            <span>Justine Seva</span>
          </div>
          <div className="info-row">
            <img src="tik-tok.png" alt="TikTok" className="icon" />
            <span>Mogu Mogu</span>
          </div>
        </div> */}
      </div>
    </div>
  </section>
    )
};