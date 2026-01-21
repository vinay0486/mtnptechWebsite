"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Lineicons } from "@lineiconshq/react-lineicons";
import {
  ReactOutlined, NextjsOutlined, AngularOutlined, VuejsOutlined,
  NodejsOutlined, PythonOutlined, TypescriptOutlined, JavascriptOutlined,
  FlutterOutlined, AwsOutlined, AzureOutlined, GoogleCloudOutlined,
  DockerOutlined, KubernetesOutlined, GitOutlined, OpenAiOutlined,
  MongodbOutlined, PostgresqlOutlined, MysqlOutlined, RadisOutlined,
  TailwindcssOutlined, FirebaseOutlined, ClaudeOutlined, GeminiOutlined,
  CopilotOutlined
} from "@lineiconshq/free-icons";

// Hero Carousel Slides Data
const heroSlides = [
  {
    eyebrow: "WE ARE MICRO TECHNOLOGIES",
    headline: "Your Partner in Digital Innovation",
    subtext: "Building tomorrow's technology solutions today. From initial concept to final deployment, we expertly transform your innovative ideas into powerful digital experiences.",
  },
  {
    eyebrow: "AI AND AUTOMATION TECH",
    headline: "Generative & Agentic AI",
    subtext: "Leverage Generative AI to create intelligent content and insights, and Agentic AI to autonomously plan, decide, and execute complex workflows—helping your business operate smarter, faster, and with confidence.",
  },
  {
    eyebrow: "WEB AND MOBILE DEVELOPMENT",
    headline: "Custom Apps Built for Growth",
    subtext: "Modern web and mobile applications carefully designed to scale seamlessly with your growing business. We speak your tech language fluently and clearly.",
  },
  {
    eyebrow: "CLOUD & DEVOPS SOLUTIONS",
    headline: "Optimized Cloud Scaling",
    subtext: "End-to-end cloud migration, management, and cost optimization to reduce cloud bills while scaling efficiently across AWS, Azure, and GCP.",
  }
];

// Hero Carousel Component
function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
        setIsAnimating(false);
      }, 500);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const slide = heroSlides[currentSlide];

  return (
    <div className="max-w-3xl lg:max-w-2xl w-full">
      {/* Eyebrow */}
      <p
        className={`text-blue-400 text-[10px] sm:text-xs md:text-sm font-semibold tracking-[0.15em] sm:tracking-[0.2em] uppercase mb-2 sm:mb-3 md:mb-5 transition-all duration-500 ${isAnimating ? 'opacity-0 -translate-y-3' : 'opacity-100 translate-y-0'
          }`}
      >
        {slide.eyebrow}
      </p>

      {/* Main Headline */}
      <h1
        className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-[1.15] mb-3 sm:mb-4 md:mb-5 transition-all duration-500 ${isAnimating ? 'opacity-0 -translate-y-3' : 'opacity-100 translate-y-0'
          }`}
      >
        {slide.headline}
      </h1>

      {/* Subtext */}
      <p
        className={`text-xs sm:text-sm md:text-base lg:text-lg text-gray-400 leading-relaxed mb-4 sm:mb-6 md:mb-8 transition-all duration-500 ${isAnimating ? 'opacity-0 -translate-y-3' : 'opacity-100 translate-y-0'
          }`}
        style={{ transitionDelay: '50ms' }}
      >
        {slide.subtext}
      </p>

      {/* Slide Indicators */}
      <div className="flex gap-2 sm:gap-3">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setIsAnimating(true);
              setTimeout(() => {
                setCurrentSlide(index);
                setIsAnimating(false);
              }, 300);
            }}
            className={`h-1 rounded-full transition-all duration-300 ${index === currentSlide
              ? 'w-8 sm:w-12 bg-blue-500'
              : 'w-2 sm:w-3 bg-white/25 hover:bg-white/40'
              }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

// Testimonials Carousel Component
function TestimonialsCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const testimonialsPerView = 3;
  const maxSlide = Math.max(0, testimonials.length - testimonialsPerView);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev >= maxSlide ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev <= 0 ? maxSlide : prev - 1));
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <section className="section-padding bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-blue-600 font-semibold">TESTIMONIALS</span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-4">What Our Clients Say</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Don't just take our word for it. Here's what our clients have to say about working with us.</p>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Testimonials Grid */}
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * (100 / testimonialsPerView)}%)` }}
            >
              {testimonials.map((t, index) => (
                <div key={index} className="w-full md:w-1/3 flex-shrink-0 px-4">
                  <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 h-full">
                    {/* <div className="flex gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div> */}
                    <p className="text-gray-600 mb-6 leading-relaxed">&ldquo;{t.content}&rdquo;</p>
                    <div className="flex items-center gap-3">
                      {/* <Image src={t.image} alt={t.name} width={48} height={48} className="rounded-full" /> */}
                      <div>
                        <p className="font-semibold text-gray-900">{t.name}</p>
                        <p className="text-sm text-gray-500">{t.role}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-12 h-12 bg-white hover:bg-blue-600 text-gray-800 hover:text-white rounded-full items-center justify-center shadow-lg transition-all duration-300 border border-gray-200"
            aria-label="Previous testimonials"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={nextSlide}
            className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-12 h-12 bg-white hover:bg-blue-600 text-gray-800 hover:text-white rounded-full items-center justify-center shadow-lg transition-all duration-300 border border-gray-200"
            aria-label="Next testimonials"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Dots Navigation */}
        <div className="flex justify-center items-center gap-3 mt-12">
          {[...Array(maxSlide + 1)].map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`transition-all duration-300 rounded-full ${index === currentSlide
                ? 'w-8 h-2 bg-blue-600'
                : 'w-2 h-2 bg-gray-300 hover:bg-gray-400'
                }`}
              aria-label={`Go to testimonial set ${index + 1}`}
            />
          ))}
          <span className="ml-2 text-sm text-gray-500">
            {currentSlide + 1} / {maxSlide + 1}
          </span>
        </div>
      </div>
    </section>
  );
}

const services = [
  { title: "Web Development", description: "Custom web applications built with modern technologies.", icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg> },
  { title: "Mobile Apps", description: "Native and cross-platform mobile applications.", icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg> },
  { title: "Cloud Services", description: "Scalable cloud solutions with AWS, Azure, GCP.", icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" /></svg> },
  { title: "Generative AI", description: "Build intelligent solutions with GPT, DALL-E, and custom models.", icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg> },
  { title: "Agentic AI", description: "Autonomous AI agents that perform complex tasks.", icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" /></svg> },
  { title: "Cloud Cost Optimization", description: "Reduce cloud bills and optimize infrastructure costs.", icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> },
  { title: "DevOps & MLOps", description: "Automated CI/CD pipelines and infrastructure.", icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg> },
  { title: "Data Analytics", description: "Transform data into actionable business insights.", icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg> },
  { title: "IoT Solutions", description: "Connect devices with smart automation.", icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" /></svg> },
];

const clients = [
  "Healthcare", "Education", "E-commerce", "Manufacturing", "Real Estate", "Logistics", "Sustainability"
];

const testimonials = [
  { name: "Dr Vipin Singh", role: "CEO, Albokoes|EnviroSustain", content: "Micro Technologies transformed our business with their exceptional web development services. The team's expertise and dedication were outstanding." },
  { name: "Kripal Singh Thakur", role: "CO-Founder, CppBuzz", content: "Micro Technologies delivered CppBuzz as a robust and user-friendly learning platform. Their technical expertise, attention to detail, and commitment to quality helped transform our vision into a fully functional educational website." },
  { name: "Ravi Trivedi", role: "Founder, PushEngage", content: "Their cloud solutions helped us scale our platform to serve thousands of students. Amazing team and support throughout the project!" },
  { name: "Brijendra Singh", role: "Founder, RevaSpark", content: "The AI solutions they built for us automated 70% of our manual processes. Outstanding results and excellent communication." },
  { name: "Amang Manager", role: "Brainstemmedia", content: "Working with Micro Technologies was a game-changer for our business. They delivered a reliable software solution that streamlined our operations and helped us scale with confidence." },
  { name: "Mr. RK Singh", role: "Founder, BSL Academy", content: "They delivered our ERP management system ahead of schedule with exceptional quality. Truly professional and reliable partners." },
];

const technologies = [
  // Frontend Frameworks
  { name: "React", icon: <Lineicons icon={ReactOutlined} size={20} /> },
  { name: "Next.js", icon: <Lineicons icon={NextjsOutlined} size={20} /> },
  { name: "Angular", icon: <Lineicons icon={AngularOutlined} size={20} /> },
  { name: "Vue.js", icon: <Lineicons icon={VuejsOutlined} size={20} /> },

  // Backend Frameworks  
  { name: "Node.js", icon: <Lineicons icon={NodejsOutlined} size={20} /> },
  { name: "Python", icon: <Lineicons icon={PythonOutlined} size={20} /> },
  { name: "FastAPI", icon: <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg> },
  { name: "Django", icon: <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><rect x="4" y="2" width="6" height="20" rx="1" /><rect x="14" y="2" width="6" height="14" rx="1" /><circle cx="17" cy="19" r="2" /></svg> },

  // Languages
  { name: "TypeScript", icon: <Lineicons icon={TypescriptOutlined} size={20} /> },
  { name: "JavaScript", icon: <Lineicons icon={JavascriptOutlined} size={20} /> },

  // Mobile
  { name: "React Native", icon: <Lineicons icon={ReactOutlined} size={20} /> },
  { name: "Flutter", icon: <Lineicons icon={FlutterOutlined} size={20} /> },

  // Cloud Platforms
  { name: "AWS", icon: <Lineicons icon={AwsOutlined} size={20} /> },
  { name: "Azure", icon: <Lineicons icon={AzureOutlined} size={20} /> },
  { name: "Google Cloud", icon: <Lineicons icon={GoogleCloudOutlined} size={20} /> },

  // DevOps & Containers
  { name: "Docker", icon: <Lineicons icon={DockerOutlined} size={20} /> },
  { name: "Kubernetes", icon: <Lineicons icon={KubernetesOutlined} size={20} /> },
  { name: "Jenkins", icon: <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M15.4 3.7c1-1.3 2-2.1 3.5-1.9 1 .1 1.8.7 2.1 1.6.4 1 0 2.2-.6 3-.7 1-1.9 1.4-3.1 1.4-1.3 0-2.5-.5-3.5-1.3-.7 1.3-1.4 2.6-2 3.9h5.1c1.3 0 2.5 1 2.5 2.4s-1.2 2.4-2.5 2.4h-5.2c-.1 4.3-.2 8.6-.2 12.9h-4c0-4.3-.1-8.6-.2-12.9H2.1C.8 15.2-.4 14.1-.4 12.8s1.2-2.4 2.5-2.4h5.2c-.6-1.3-1.3-2.6-1.9-3.9-1 .8-2.2 1.3-3.6 1.3-1.1 0-2.3-.4-3-1.4-.6-.8-1-2-.6-3 .2-.9 1-1.5 2-1.6 1.5-.1 2.5.7 3.5 1.9.9 1 2.3 2.6 3.8 2.6 1.5 0 2.9-1.6 3.8-2.6zM8.2 6.8c.4-.6.3-1.3-.2-1.8-.5-.5-1.3-.5-1.7-.1-.5.5-.4 1.3.1 1.8.4.4.9.5 1.3.4.2 0 .4-.1.5-.3zm7.6 0c.5.2.9.1 1.3-.3.4-.4.4-1.1-.1-1.6-.4-.5-1.2-.5-1.6.1-.5.5-.5 1.2-.1 1.6.2.2.4.2.5.2z" /></svg> },
  { name: "Git", icon: <Lineicons icon={GitOutlined} size={20} /> },
  { name: "Nginx", icon: <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M22 2v20l-8-6.1V4.7L22 2zM10 20.9l-8-6V4.7l8 6.1v10.1zM10 4.1L2 1.9v1.9l8 2.2V4.1zm4 15.8l8 2.2v-1.9l-8-2.2v1.9z" /></svg> },

  // Generative & Agentic AI
  { name: "OpenAI", icon: <Lineicons icon={OpenAiOutlined} size={20} /> },
  { name: "Anthropic", icon: <Lineicons icon={ClaudeOutlined} size={20} /> },
  { name: "Gemini", icon: <Lineicons icon={GeminiOutlined} size={20} /> },
  { name: "GitHub Copilot", icon: <Lineicons icon={CopilotOutlined} size={20} /> },
  { name: "Hugging Face", icon: <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-2.5-9.5c.83 0 1.5-1.12 1.5-2.5s-.67-2.5-1.5-2.5-1.5 1.12-1.5 2.5.67 2.5 1.5 2.5zm5 0c.83 0 1.5-1.12 1.5-2.5s-.67-2.5-1.5-2.5-1.5 1.12-1.5 2.5.67 2.5 1.5 2.5zm-8.5 2h3c.28 0 .5.22.5.5s-.22.5-.5.5h-3c-.28 0-.5-.22-.5-.5s.22-.5.5-.5zm13 0h-3c-.28 0-.5.22-.5.5s.22.5.5.5h3c.28 0 .5-.22.5-.5s-.22-.5-.5-.5zm-6.5 4c0 1.1.9 2 2 2s2-.9 2-2h-4z" /></svg> },
  { name: "LangChain", icon: <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M14.5 9h-5c-3 0-5.5 2.5-5.5 5.5s2.5 5.5 5.5 5.5h2.5v-2H9.5c-1.9 0-3.5-1.6-3.5-3.5s1.6-3.5 3.5-3.5h5V9zm-5-2h5c3 0 5.5-2.5 5.5-5.5S17.5 4 14.5 4H12v2h2.5c1.9 0 3.5 1.6 3.5 3.5s-1.6 3.5-3.5 3.5h-5v-2zm-3 4h11v2H6.5v-2z" /></svg> },
  { name: "LlamaIndex", icon: <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M8 2h8L12 6zm-2 6l2-2h8l-2 2zM6 10l2-2h8l-2 2zM4 14l2-2h8l-2 2zM2 18l2-2h8l-2 2z" /></svg> },
  { name: "Pinecone", icon: <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L4.5 6.5l7.5 4.5 7.5-4.5L12 2zm0 9L4.5 15.5l7.5 4.5 7.5-4.5L12 11zm0 9l-7.5-4.5v-9l7.5 4.5 7.5-4.5v9L12 20z" /></svg> },

  // AI/ML Frameworks
  { name: "TensorFlow", icon: <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2v20M12 6L6 9v6l6 3 6-3V9l-6-3z" fill="none" stroke="currentColor" strokeWidth="1.5" /><path d="M12 12l-6-3M12 12l6-3M12 12v6" stroke="currentColor" strokeWidth="1.5" /></svg> },
  { name: "PyTorch", icon: <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M11.66 1.76c-.05-.03-.89-.52-1.39.29-1.25 2.05-.1 4.57 2.2 4.14 0 0-3.23.4-3.52 4.41-.31 4.29 4.3 6.91 3.25 11.23.51-.83.83-1.63.95-2.39.11-.69 0-2.45-1.55-3.29 0 0-1.89-1.34 1.15-3.93 1.25-1.07 1-2.91 1-2.91s.36 1.31.25 3.03c-.02.44-.09.91-.18 1.41 1.7-1.19 1.4-3.66 1.4-3.66s.71 1.42.1 3.24c-.21.63-.51 1.23-.87 1.78l.42-.11c.96-.26 1.76.5 1.76.5s-1.12.91-2.49 1.25c-1.37.34-1.92 2.28-2.61 3.25-.07-.27-.12-.55-.16-.83-.17-1.14-.03-2.35.39-3.48-2.58 2.08-3.51 5.37-3.09 5.37.42 0 1.29-3.08 2.37-4.14 0 0-2.17 2.87-1.16 4.14 1.01 1.27 3.52 0 3.52 0-.66 1.55-1.87 2.26-1.87 2.26s2.51-.77 2.87-2.61c.36-1.84-.71-2.67-1.46-3.87 0 0 .89 1.46 1.19 2.58.3.36 1.58.62 1.58.62s-.48-1.58-1.9-2.38c-.33-.18-.63-.36-.92-.54 2.26-.6 2.38-3.03 2.38-3.03s-1.01 1.93-2.91 2.32c-.12-.66-.18-1.31-.15-1.93.09-1.84 1.07-3.39 1.07-3.39s-2.02.8-2.61 2.97c-.3-1.66.18-3.33 1.37-4.52 0 0-1.4.3-2.32 1.84-.12-1.99 1.16-3.78 1.16-3.78S13.2 4.43 12.37 5.77c-.15-2.02.95-3.06.95-3.06s-1.01-.12-1.66-.95" /></svg> },
  { name: "OpenAI", icon: <Lineicons icon={OpenAiOutlined} size={20} /> },

  // Databases
  { name: "MongoDB", icon: <Lineicons icon={MongodbOutlined} size={20} /> },
  { name: "PostgreSQL", icon: <Lineicons icon={PostgresqlOutlined} size={20} /> },
  { name: "MySQL", icon: <Lineicons icon={MysqlOutlined} size={20} /> },
  { name: "Redis", icon: <Lineicons icon={RadisOutlined} size={20} /> },

  // CSS & Styling
  { name: "Tailwind CSS", icon: <Lineicons icon={TailwindcssOutlined} size={20} /> },

  // Tools
  { name: "GraphQL", icon: <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="3" r="1.5" /><circle cx="20" cy="8" r="1.5" /><circle cx="20" cy="16" r="1.5" /><circle cx="12" cy="21" r="1.5" /><circle cx="4" cy="16" r="1.5" /><circle cx="4" cy="8" r="1.5" /><path d="M12 3l8 5m0 8l-8 5m-8-5l8 5M4 8l8-5m0 18V3M4 8l16 8M20 8L4 16" stroke="currentColor" strokeWidth="1" fill="none" /></svg> },
  { name: "Firebase", icon: <Lineicons icon={FirebaseOutlined} size={20} /> },
  { name: "Nginx", icon: <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M4 4v16l7-8-7-8zM20 4v16l-7-8 7-8z" /><path d="M4 12h16" stroke="white" strokeWidth="1.5" /></svg> },
];

const faqs = [
  { q: "What services do you offer?", a: "We offer web development, mobile apps, cloud services, DevOps, AI/ML, IoT solutions, and IT consulting." },
  { q: "How long does a typical project take?", a: "Timelines vary by complexity. Simple websites take 2-4 weeks, while enterprise apps may take 3-6 months." },
  { q: "Do you provide ongoing support?", a: "Yes, we offer 24/7 support and maintenance services for all our projects." },
  { q: "What is your pricing model?", a: "We offer flexible pricing including fixed-price projects, time & materials, and dedicated team models." },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section - Paktolus Style */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-[#0a0a1a]">
        {/* Blue Glow Effects */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Main blue glow - left side */}
          <div className="absolute -left-32 top-1/3 w-[600px] h-[600px] bg-blue-600/30 rounded-full blur-[150px]"></div>
          {/* Secondary glow - right bottom */}
          <div className="absolute -right-32 bottom-0 w-[500px] h-[500px] bg-indigo-500/20 rounded-full blur-[120px]"></div>
          {/* Top accent */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-blue-500/10 rounded-full blur-[100px]"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center min-h-[600px]">
            {/* Text Content */}
            <div className="flex justify-center lg:justify-start">
              <HeroCarousel />
            </div>

            {/* Animated 3D Cubes - Right Side */}
            <div className="relative h-full w-full pointer-events-none hidden lg:block min-h-[500px]">
              <div className="absolute inset-0">
                {/* Floating cube 1 */}
                <div className="absolute right-[10%] top-[20%] w-32 h-32 animate-float-slow">
                  <div className="w-full h-full bg-gradient-to-br from-blue-600/40 to-blue-800/60 backdrop-blur-sm rounded-xl transform rotate-12 shadow-2xl shadow-blue-500/20 border border-blue-500/20"></div>
                </div>
                {/* Floating cube 2 */}
                <div className="absolute right-[25%] top-[35%] w-40 h-40 animate-float-medium">
                  <div className="w-full h-full bg-gradient-to-br from-indigo-600/50 to-purple-800/60 backdrop-blur-sm rounded-xl transform -rotate-6 shadow-2xl shadow-indigo-500/20 border border-indigo-500/20"></div>
                </div>
                {/* Floating cube 3 */}
                <div className="absolute right-[5%] top-[50%] w-28 h-28 animate-float-fast">
                  <div className="w-full h-full bg-gradient-to-br from-blue-500/30 to-blue-700/50 backdrop-blur-sm rounded-xl transform rotate-45 shadow-2xl shadow-blue-500/20 border border-blue-500/20"></div>
                </div>
                {/* Floating cube 4 */}
                <div className="absolute right-[30%] top-[60%] w-24 h-24 animate-float-slow">
                  <div className="w-full h-full bg-gradient-to-br from-slate-600/40 to-slate-800/60 backdrop-blur-sm rounded-xl transform -rotate-12 shadow-2xl border border-white/10"></div>
                </div>
                {/* Floating cube 5 - Large back */}
                <div className="absolute right-[15%] top-[25%] w-52 h-52 animate-float-medium opacity-60">
                  <div className="w-full h-full bg-gradient-to-br from-blue-700/20 to-indigo-900/40 backdrop-blur-sm rounded-2xl transform rotate-6 shadow-2xl border border-blue-500/10"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted By Section */}
      <section className="py-12 bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-gray-500 text-sm mb-8">INDUSTRIES WE SERVE</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            {clients.map((client, i) => (
              <span key={i} className="text-gray-400 font-semibold text-lg">{client}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-blue-600 font-semibold">OUR SERVICES</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-4">What We Offer</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">Comprehensive technology solutions to help your business grow and succeed in the digital age.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="card group">
                <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                {/* <Link href="/services" className="text-blue-600 font-medium inline-flex items-center gap-2 group-hover:gap-3 transition-all">
                  Learn More <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </Link> */}
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/services" className="font-semibold py-4 px-6 rounded-lg transition-all duration-300 bg-blue-600 text-white hover:bg-blue-700">{"View All Services ->"}</Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <Image src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=700&h=500&fit=crop" alt="Office workspace" width={700} height={500} className="rounded-2xl shadow-xl" />
              <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-blue-600 rounded-2xl -z-10"></div>
            </div>
            <div>
              <span className="text-blue-600 font-semibold">ABOUT US</span>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-6">Your Trusted IT Partner Since 2002</h2>
              <p className="text-gray-600 mb-6 text-lg leading-relaxed">Based in Bhopal, Micro Technologies is a leading IT solutions provider committed to transforming businesses through innovative technology.</p>
              <p className="text-gray-600 mb-8 leading-relaxed">We specialize in web development, mobile applications, cloud services, DevOps, AI/ML, and IoT solutions. Our team experts brings together diverse skills to deliver solutions that truly make a difference.</p>

              <div className="grid grid-cols-2 gap-6 mb-8">
                {["Expert Teams", "ISO Certified Company", "Agile Development", "24/7 Support"].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                    <span className="text-gray-700 font-medium">{item}</span>
                  </div>
                ))}
              </div>
              <Link href="/about" className="font-semibold py-4 px-6 rounded-lg transition-all duration-300 bg-blue-600 text-white hover:bg-blue-700">{"Learn More About Us ->"}</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-blue-600 font-semibold">TECHNOLOGIES</span>
            <h2 className="text-3xl font-bold text-gray-900 mt-2">Tools & Technologies We Use</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {technologies.map((tech, i) => (
              <div key={i} className="flex items-center gap-3 px-4 py-3 bg-gray-100 rounded-xl text-gray-700 font-medium hover:bg-blue-100 hover:text-blue-600 transition-colors cursor-default">
                <span className="text-blue-600">{tech.icon}</span>
                <span>{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <TestimonialsCarousel />

      {/* CTA Section */}
      <section className="section-padding bg-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to Start Your Project?</h2>
          <p className="text-blue-100 text-xl mb-10">Let's discuss how we can help transform your business with our technology solutions.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="bg-white text-blue-600 font-semibold py-4 px-8 rounded-lg hover:bg-gray-100 transition-colors inline-flex items-center justify-center gap-2 text-lg">
              Get Free Consultation
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
