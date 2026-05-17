"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import AboutMetric from '@/components/sections/about/AboutMetric';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardEight from '@/components/sections/feature/FeatureCardEight';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';
import { Award, Shield, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="directional-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="pill"
        contentWidth="smallMedium"
        sizing="medium"
        background="circleGradient"
        cardStyle="layered-gradient"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="layered"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Services",
          id: "features",
        },
        {
          name: "Testimonials",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="DA Tech"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitKpi
      background={{
        variant: "gradient-bars",
      }}
      title="Build Your Future with DA Tech"
      description="We specialize in cutting-edge design, scalable development, and growth-driven digital marketing. Transform your ideas into reality."
      kpis={[
        {
          value: "200+",
          label: "Projects Completed",
        },
        {
          value: "98%",
          label: "Client Retention",
        },
        {
          value: "15+",
          label: "Industries Served",
        },
      ]}
      enableKpiAnimation={true}
      buttons={[
        {
          text: "Get Started",
          href: "#contact",
        },
        {
          text: "Our Services",
          href: "#features",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/female-manager-engaged-budget-analysis-strategy-development_482257-116629.jpg"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/businessman-smiling-airport-terminal_107420-85119.jpg",
          alt: "Executive 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/front-view-portrait-beautiful-woman_23-2148317338.jpg",
          alt: "Executive 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smiling-young-businessman-suit-looking-camera-meeting_1163-4654.jpg",
          alt: "Executive 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/joyful-businesswoman-holding-tablet_74855-2024.jpg",
          alt: "Executive 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/confident-businesswoman-looking-away_23-2148452694.jpg",
          alt: "Executive 5",
        },
      ]}
      avatarText="Trusted by 500+ professionals worldwide"
      marqueeItems={[
        {
          type: "text",
          text: "Scalable Infrastructure",
        },
        {
          type: "text",
          text: "Global Tech Partnerships",
        },
        {
          type: "text",
          text: "Security First Approach",
        },
        {
          type: "text",
          text: "Agile Methodologies",
        },
        {
          type: "text",
          text: "Innovation Focused",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <AboutMetric
      useInvertedBackground={false}
      title="Why Partner With Us?"
      metrics={[
        {
          icon: Zap,
          label: "Speed to Market",
          value: "Fast",
        },
        {
          icon: Shield,
          label: "Security Focused",
          value: "Highest",
        },
        {
          icon: Award,
          label: "Quality Assurance",
          value: "100%",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardEight
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          title: "Design",
          description: "User-centric UI/UX design that engages your audience.",
          imageSrc: "http://img.b2bpic.net/free-photo/business-owner-analyzing-blank-mockup-display-smartphone_482257-87225.jpg",
          imageAlt: "Design services",
        },
        {
          title: "Development",
          description: "Robust, scalable web and mobile applications using modern stacks.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-programmer-sitting-desk_23-2149101153.jpg",
          imageAlt: "Development services",
        },
        {
          title: "Digital Marketing",
          description: "Data-driven marketing strategies to accelerate business growth.",
          imageSrc: "http://img.b2bpic.net/free-photo/shares-sharing-give-togetherness-community-concept_53876-21162.jpg",
          imageAlt: "Marketing services",
        },
      ]}
      title="Comprehensive Tech Solutions"
      description="Everything you need to launch and grow in the digital space."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Startup Launch",
          price: "$2,500",
          imageSrc: "http://img.b2bpic.net/free-photo/sales-assistant-planning-business-charts-digital-laptop-working-with-e-commerce-e-shopping-management-company-office-manager-using-statistics-develop-creative-project_482257-39076.jpg",
        },
        {
          id: "p2",
          name: "Growth Scaling",
          price: "$5,000",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-editing-video-her-laptop-microphone-table-working-from-home_1268-17364.jpg",
        },
        {
          id: "p3",
          name: "Enterprise Solution",
          price: "Custom",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-still-life-graphics-composition_23-2148991209.jpg",
        },
        {
          id: "p4",
          name: "UX Audit",
          price: "$1,200",
          imageSrc: "http://img.b2bpic.net/free-photo/employee-examining-company-performance_482257-121856.jpg",
        },
        {
          id: "p5",
          name: "SEO & Content",
          price: "$1,500",
          imageSrc: "http://img.b2bpic.net/free-photo/businessman-interacting-with-futuristic-graphics_23-2151003694.jpg",
        },
        {
          id: "p6",
          name: "MVP Build",
          price: "$8,000",
          imageSrc: "http://img.b2bpic.net/free-photo/german-stock-exchange-frankfurt-germany_1268-20930.jpg",
        },
      ]}
      title="Strategic Tech Packages"
      description="Choose the right service path for your growth goals."
    />
  </div>

  <div id="socialProof" data-section="socialProof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "Microsoft",
        "Google",
        "Amazon",
        "Tesla",
        "Nvidia",
        "Meta",
        "Salesforce",
      ]}
      title="Trusted by Industry Leaders"
      description="We are proud to work with top-tier organizations."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwelve
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah Miller",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-smiley-woman-with-tablet_23-2149442286.jpg",
        },
        {
          id: "2",
          name: "John Davis",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-entrepreneur-with-corporate-job-looking-camera-business-office-portrait-young-man-preparing-work-planning-development-industry-with-technology-computer_482257-29387.jpg",
        },
        {
          id: "3",
          name: "Emily Chen",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-mature-businessman-using-digital-tablet-caf_23-2147955292.jpg",
        },
        {
          id: "4",
          name: "Robert Smith",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-confident-young-woman-with-eyeglasses_23-2148452693.jpg",
        },
        {
          id: "5",
          name: "Lisa Wang",
          imageSrc: "http://img.b2bpic.net/free-photo/confident-middle-aged-businesswoman_74855-1573.jpg",
        },
      ]}
      cardTitle="Success Stories"
      cardTag="Testimonials"
      cardAnimation="slide-up"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "1",
          title: "How do you start?",
          content: "We begin with a discovery call.",
        },
        {
          id: "2",
          title: "What is the timeline?",
          content: "Timelines vary by project scope.",
        },
        {
          id: "3",
          title: "Do you offer support?",
          content: "Yes, we provide ongoing maintenance.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Get quick answers to common queries."
      faqsAnimation="blur-reveal"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "radial-gradient",
      }}
      tag="Contact"
      title="Ready to Start Your Project?"
      description="Drop us a line to discuss how we can help your business thrive."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="DA Tech"
      columns={[
        {
          title: "Services",
          items: [
            {
              label: "Design",
              href: "#",
            },
            {
              label: "Development",
              href: "#",
            },
          ],
        },
        {
          title: "Company",
          items: [
            {
              label: "About",
              href: "#",
            },
            {
              label: "Careers",
              href: "#",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
