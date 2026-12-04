import React from "react";
import Link from "next/link";
import {
    FaUsers,
    FaBuilding,
    FaClock,
    FaUserPlus,
    FaArrowRight,
} from "react-icons/fa";

const QAOutsourcingEngagementModels: React.FC = () => {
    const models = [
        {
            icon: <FaUsers className="text-3xl" />,
            title: "Dedicated QA Team",
            color: "indigo",
            description:
                "A team that works only on your product, as an extension of your own.",
            bestWhen: "Ongoing development with a stable roadmap",
            href: "/dedicated-qa-team",
        },
        {
            icon: <FaBuilding className="text-3xl" />,
            title: "Managed Testing",
            color: "cyan",
            description:
                "We own the whole QA function — strategy, execution and reporting — against agreed quality goals.",
            bestWhen: "You want the outcome owned, not just people supplied",
            href: "/managed-testing-services",
        },
        {
            icon: <FaClock className="text-3xl" />,
            title: "On-Demand / Project-Based QA",
            color: "green",
            description:
                "Testing for a specific release, sprint or launch.",
            bestWhen: "Work comes in bursts",
            href: "/qa-engineer-on-demand",
        },
        {
            icon: <FaUserPlus className="text-3xl" />,
            title: "Staff Augmentation",
            color: "orange",
            description:
                "Individual QA engineers join your team, under your management.",
            bestWhen: "You run the process and need capacity",
            href: "/staff-augmentation",
        },
    ];

    const getColorClasses = (color: string) => {
        const colorMap: { [key: string]: { gradient: string; light: string; text: string } } = {
            indigo: { gradient: "from-indigo-500 to-indigo-600", light: "bg-indigo-50", text: "text-indigo-600" },
            cyan: { gradient: "from-cyan-500 to-cyan-600", light: "bg-cyan-50", text: "text-cyan-600" },
            green: { gradient: "from-green-500 to-green-600", light: "bg-green-50", text: "text-green-600" },
            orange: { gradient: "from-orange-500 to-orange-600", light: "bg-orange-50", text: "text-orange-600" },
        };
        return colorMap[color] || colorMap.indigo;
    };

    return (
        <section className="py-16 px-8 md:px-12 lg:px-24 bg-white">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <div className="inline-flex items-center bg-brand-blue gap-2 text-white px-3 py-2 rounded-full mb-5">
                        <span className="text-sm">● Engagement Models</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Ways to <span className="text-brand-blue">work with us</span>
                    </h2>
                    <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                        Choose the engagement model that fits how you build and release.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    {models.map((model, index) => {
                        const colors = getColorClasses(model.color);
                        return (
                            <div
                                key={index}
                                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 flex flex-col"
                            >
                                <div className={`bg-gradient-to-r ${colors.gradient} p-5 text-white`}>
                                    <div className="flex items-center gap-4">
                                        {model.icon}
                                        <h3 className="text-lg font-bold">{model.title}</h3>
                                    </div>
                                </div>
                                <div className="p-6 flex-1 flex flex-col">
                                    <p className="text-gray-600 text-sm mb-2">{model.description}</p>
                                    <p className="text-gray-800 text-sm mb-4 flex-1">
                                        <strong>Best when:</strong> {model.bestWhen}
                                    </p>
                                    <Link
                                        href={model.href}
                                        className={`inline-flex items-center gap-2 text-sm font-semibold ${colors.text} hover:underline`}
                                    >
                                        Learn more
                                        <FaArrowRight className="text-xs" />
                                    </Link>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <p className="text-center text-gray-600 mt-8">
                    You can also{" "}
                    <Link href="/hire-qa-engineer" className="text-brand-blue font-semibold underline">
                        hire QA engineers individually
                    </Link>
                    .
                </p>

                {/* Batch 1 brief (Dec 2026). No starting price until one is
                    confirmed that matches Clutch and GoodFirms; this is the
                    brief’s fallback sentence. */}
                <p className="max-w-3xl mx-auto text-gray-700 leading-relaxed mt-6">
                    <strong className="text-gray-900">What drives the cost:</strong> the model,
                    the number of testers, the platforms in scope (web, mobile, API), how much
                    automation you want, and the hours of overlap you need. Send us your team
                    size and release cadence and we will send a fixed proposal, set against what
                    the same work costs you in-house.
                </p>
            </div>
        </section>
    );
};

export default QAOutsourcingEngagementModels;
