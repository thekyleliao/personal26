"use client";

import { useEffect, useState } from "react";
import { SectionCard } from "./SectionCard";

export function AboutSection() {
  const [imageSrc, setImageSrc] = useState("/hero.jpg");

  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight;
      if (window.scrollY > heroHeight * 0.8) {
        setImageSrc("/hero2.jpg");
      } else {
        setImageSrc("/hero.jpg");
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // initial check

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <SectionCard id="about" title="About" imageSrc={imageSrc}>
      <dl className="about-list space-y-4">
        <div className="flex flex-col sm:flex-row sm:gap-4 gap-1">
          <dt className="about-list__term">Size</dt>
          <dd className="about-list__detail">One 5&apos;10&quot; 20 Y/O Male.</dd>
        </div>
        <div className="flex flex-col sm:flex-row sm:gap-4 gap-1">
          <dt className="about-list__term">Activity</dt>
          <dd className="about-list__detail">
            Studying Computer Engineering at Purdue. ROTC Cadet. Hiking with
            the Outing Club. Deploying code at global hackathons. Studying
            Mandarin, Spanish, and Russian.
          </dd>
        </div>
        <div className="flex flex-col sm:flex-row sm:gap-4 gap-1">
          <dt className="about-list__term">Location</dt>
          <dd className="about-list__detail">
            West Lafayette, IN. Originally from Queens, NY. Frequently mobile.
          </dd>
        </div>
        <div className="flex flex-col sm:flex-row sm:gap-4 gap-1">
          <dt className="about-list__term">Unit</dt>
          <dd className="about-list__detail">
            Wearing free tech merch, running shoes, and a black backpack.
          </dd>
        </div>
        <div className="flex flex-col sm:flex-row sm:gap-4 gap-1">
          <dt className="about-list__term">Time</dt>
          <dd className="about-list__detail">
            Last seen posting on LinkedIn at 0200 hrs.
          </dd>
        </div>
        <div className="flex flex-col sm:flex-row sm:gap-4 gap-1">
          <dt className="about-list__term">Equipment</dt>
          <dd className="about-list__detail">
            Phone, Laptop, and a Casio F-91W.
          </dd>
        </div>
      </dl>
    </SectionCard>
  );
}
