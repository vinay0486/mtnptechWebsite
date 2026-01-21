import Link from "next/link";
import Image from "next/image";

export const metadata = {
    title: "Our Services",
    description: "Comprehensive IT solutions including web development, mobile apps, cloud services, DevOps, AI/ML, and IoT.",
    openGraph: {
        title: "Our Services | Micro Technologies",
        description: "Comprehensive IT solutions including web development, mobile apps, cloud services, DevOps, AI/ML, and IoT.",
        url: "https://mtnptech.com/services",
    },
};

const services = [
    {
        title: "Web Development",
        description: "Build modern, responsive web applications that deliver exceptional user experiences and drive business growth. We use the latest technologies to create fast, secure, and scalable websites.",
        features: ["Custom Web Applications", "E-commerce Solutions", "CMS Development", "Progressive Web Apps", "API Development", "UI/UX Design"],
        technologies: ["React", "Next.js", "Node.js", "Python", "PostgreSQL"],
        image: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=600&h=400&fit=crop",
    },
    {
        title: "Mobile App Development",
        description: "Create powerful mobile applications for iOS and Android that engage users and drive success. We build native and cross-platform apps with beautiful interfaces and smooth performance.",
        features: ["iOS Development", "Android Development", "Cross-Platform Apps", "UI/UX Design", "App Store Optimization", "Push Notifications"],
        technologies: ["React Native", "Flutter", "Swift", "Kotlin", "Firebase"],
        image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop",
    },
    {
        title: "Cloud Services",
        description: "Seamlessly migrate and manage your infrastructure on AWS, Azure, or Google Cloud. We help you reduce costs, improve scalability, and ensure high availability.",
        features: ["Cloud Migration", "Infrastructure Setup", "Cost Optimization", "Security & Compliance", "Disaster Recovery", "24/7 Monitoring"],
        technologies: ["AWS", "Azure", "Google Cloud", "Docker", "Kubernetes"],
        image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=600&h=400&fit=crop",
    },
    {
        title: "Generative AI",
        description: "Leverage cutting-edge generative AI models to create content, automate workflows, and build intelligent applications. From GPT-powered chatbots to image generation, we help you harness the power of AI.",
        features: ["Custom GPT Solutions", "Content Generation", "AI Chatbots", "Image & Video Generation", "Code Generation", "Document Processing"],
        technologies: ["OpenAI GPT", "LangChain", "Stable Diffusion", "Midjourney", "Claude"],
        image: "https://images.unsplash.com/photo-1677756119517-756a188d2d94?w=600&h=400&fit=crop",
    },
    {
        title: "Agentic AI",
        description: "Build autonomous AI agents that can perform complex tasks, make decisions, and interact with multiple systems. Our agentic AI solutions help automate business processes end-to-end.",
        features: ["Autonomous Agents", "Multi-Agent Systems", "Task Automation", "Decision Making AI", "Workflow Orchestration", "API Integration"],
        technologies: ["AutoGPT", "LangGraph", "CrewAI", "AgentGPT", "Semantic Kernel"],
        image: "https://images.unsplash.com/photo-1676299081847-824916de030a?w=600&h=400&fit=crop",
    },
    {
        title: "Cloud Cost Optimization",
        description: "Dramatically reduce your cloud infrastructure costs without sacrificing performance. We analyze your usage patterns, identify waste, and implement automated cost-saving strategies.",
        features: ["Cost Analysis & Audits", "Resource Right-sizing", "Reserved Instances", "Auto-scaling Setup", "Unused Resource Cleanup", "Multi-cloud Optimization"],
        technologies: ["AWS Cost Explorer", "Azure Cost Management", "CloudHealth", "Spot Instances", "Terraform"],
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
    },
    {
        title: "DevOps & MLOps",
        description: "Streamline development and deployment with modern automation and CI/CD pipelines. We help you ship faster with fewer bugs and better reliability.",
        features: ["CI/CD Pipelines", "Infrastructure as Code", "Container Orchestration", "Automated Testing", "Monitoring & Logging", "ML Model Deployment"],
        technologies: ["Jenkins", "GitLab CI", "Terraform", "Ansible", "Prometheus"],
        image: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=600&h=400&fit=crop",
    },
    {
        title: "Data Analytics & BI",
        description: "Transform raw data into actionable insights with advanced analytics and business intelligence solutions. We help you make data-driven decisions that accelerate growth.",
        features: ["Data Warehousing", "ETL Pipelines", "Real-time Analytics", "Custom Dashboards", "Predictive Analytics", "Data Visualization"],
        technologies: ["Power BI", "Tableau", "Apache Spark", "Snowflake", "Databricks"],
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
    },
    {
        title: "IoT Solutions",
        description: "Connect devices and enable smart automation across your business operations. We build end-to-end IoT solutions from sensors to dashboards.",
        features: ["Device Integration", "Real-time Monitoring", "Smart Automation", "Industrial IoT", "Home Automation", "Data Analytics"],
        technologies: ["Arduino", "Raspberry Pi", "MQTT", "AWS IoT", "Azure IoT Hub"],
        image: "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?w=600&h=400&fit=crop",
    },
];

const process = [
    {
        step: "01",
        title: "Discovery",
        description: "We analyze your requirements, understand your goals, and create a detailed project roadmap.",
        icon: <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
    },
    {
        step: "02",
        title: "Design",
        description: "Our team designs the solution architecture and creates wireframes and prototypes.",
        icon: <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" /></svg>
    },
    {
        step: "03",
        title: "Development",
        description: "We build your solution using agile methodologies with regular updates and demos.",
        icon: <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>
    },
    {
        step: "04",
        title: "Testing",
        description: "Rigorous QA testing ensures your product is bug-free and performs perfectly.",
        icon: <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>
    },
    {
        step: "05",
        title: "Deployment",
        description: "We deploy your solution to production with zero downtime and smooth transitions.",
        icon: <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>
    },
    {
        step: "06",
        title: "Support",
        description: "Ongoing maintenance, monitoring, and support to keep your systems running optimally.",
        icon: <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
    },
];

const industries = [
    "Healthcare", "Education", "E-commerce", "Manufacturing", "Real Estate", "Logistics", "Sustainability"
];

export default function ServicesPage() {
    return (
        <div className="min-h-screen bg-white">
            {/* Hero */}
            <section className="pt-24 pb-16 mt-16 bg-gradient-to-b from-blue-50 to-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto">
                        <span className="text-blue-600 font-semibold">OUR SERVICES</span>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mt-2 mb-6">Technology Solutions That Deliver Results</h1>
                        <p className="text-xl text-gray-600 leading-relaxed">From cloud migration to AI development, we offer end-to-end technology services that transform your business and drive growth.</p>
                    </div>
                </div>
            </section>

            {/* Industries */}
            <section className="py-12 bg-blue-600">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <p className="text-center text-blue-100 mb-6">INDUSTRIES WE SERVE</p>
                    <div className="flex flex-wrap justify-center gap-4">
                        {industries.map((industry, i) => (
                            <span key={i} className="px-4 py-2 bg-white/10 text-white rounded-full text-sm">{industry}</span>
                        ))}
                    </div>
                </div>
            </section>

            {/* Services */}
            <section className="section-padding">
                <div className="max-w-7xl mx-auto space-y-32">
                    {services.map((service, index) => (
                        <div key={index} className={`grid lg:grid-cols-2 gap-16 items-center ${index % 2 === 1 ? 'lg:grid-flow-dense' : ''}`}>
                            <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{service.title}</h2>
                                <p className="text-gray-600 mb-6 text-lg leading-relaxed">{service.description}</p>

                                <div className="grid grid-cols-2 gap-4 mb-6">
                                    {service.features.map((feature, i) => (
                                        <div key={i} className="flex items-center gap-2">
                                            <svg className="w-5 h-5 text-blue-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                                            <span className="text-gray-700">{feature}</span>
                                        </div>
                                    ))}
                                </div>

                                {/* <div className="mb-8">
                                    <p className="text-sm text-gray-500 mb-2">Technologies:</p>
                                    <div className="flex flex-wrap gap-2">
                                        {service.technologies.map((tech, i) => (
                                            <span key={i} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">{tech}</span>
                                        ))}
                                    </div>
                                </div> */}
                            </div>
                            <div className={`relative ${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                                <Image src={service.image} alt={service.title} width={600} height={400} className="rounded-2xl shadow-xl w-full" />
                                <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-blue-600/10 rounded-2xl -z-10"></div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Process */}
            <section className="section-padding bg-gray-50">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <span className="text-blue-600 font-semibold">OUR PROCESS</span>
                        <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-4">How We Work</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">We follow a proven methodology to ensure successful project delivery and client satisfaction.</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {process.map((item, i) => (
                            <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="w-14 h-14 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold">{item.step}</div>
                                    <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">{item.icon}</div>
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                                <p className="text-gray-600">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="section-padding">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <span className="text-blue-600 font-semibold">WHY CHOOSE US</span>
                            <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-6">The Micro Technologies Advantage</h2>
                            <div className="space-y-6">
                                {[
                                    { title: "Expert Team", desc: "Skilled professionals with diverse expertise" },
                                    { title: "Proven Track Record", desc: "Projects delivered on time" },
                                    { title: "Agile Methodology", desc: "Flexible, iterative development with regular updates" },
                                    { title: "Competitive Pricing", desc: "Quality solutions at cost-effective rates" },
                                ].map((item, i) => (
                                    <div key={i} className="flex items-start gap-4">
                                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                            <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-gray-900">{item.title}</h3>
                                            <p className="text-gray-600">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div>
                            <Image src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=500&fit=crop" alt="Team meeting" width={600} height={500} className="rounded-2xl shadow-xl" />
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section-padding bg-blue-600">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-4xl font-bold text-white mb-6">Ready to Transform Your Business?</h2>
                    <p className="text-blue-100 text-xl mb-8">Let's discuss how our services can help you achieve your technology goals.</p>
                    <Link href="/contact" className="bg-white text-blue-600 font-semibold py-4 px-8 rounded-lg hover:bg-gray-100 transition-colors inline-flex items-center gap-2 text-lg">
                        Contact Us Today
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                    </Link>
                </div>
            </section>
        </div>
    );
}
