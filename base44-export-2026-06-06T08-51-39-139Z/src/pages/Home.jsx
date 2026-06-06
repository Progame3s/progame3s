import React from "react";
import HeroSection from "../components/home/HeroSection";
import FeaturedVideos from "../components/home/FeaturedVideos";
import ShortsSection from "../components/home/ShortsSection";
import ChannelInfo from "../components/home/ChannelInfo";
import NewsletterSection from "../components/home/NewsletterSection";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <FeaturedVideos />
      <ShortsSection />
      <ChannelInfo />
      <NewsletterSection />
    </div>
  );
}