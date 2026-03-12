
export default function Services() {
    const services = [
        {
            icon: "🌍",
            title: "Multi-Country Visa",
            desc: "Specialized visa services for multiple countries worldwide.",
        },
        {
            icon: "🕒",
            title: "Experienced Experts",
            desc: "Years of experience in visa consultation and processing.",
        },
        {
            icon: "🎧",
            title: "Complete Assistance",
            desc: "End-to-end support from application to visa approval.",
        },
        {
            icon: "🎧",
            title: "Trusted Visa Consultation",
            desc: "Our experts guide you through every step of your visa journey, ensuring accuracy, transparency, and faster approvals.",
        },
    ];

    return (
        <section className="support-section">
            <div className="support-container">

                {/* LEFT IMAGE */}
                <div className="support-image">
                    <img
                        src="https://mailer.riya.travel/riya-travel-b2c/images/why-choose.png"
                        alt="Visa Consultation"
                    />
                </div>

                {/* RIGHT CONTENT */}
                <div className="why-content">
                    <h2>
                        Why Choose <span>Riya Visa Services</span>
                    </h2>
                    <p className="subtitle">
                        We provide transparent, fast, and reliable visa solutions to make
                        your international journey stress-free.
                    </p>

                    <div className="services-grid">
                        {services.map((item, index) => (
                            <div className="flip-card" key={index}>
                                <div className="flip-inner">

                                    {/* FRONT */}
                                    <div className="flip-front">
                                        <div className="icon">{item.icon}</div>
                                        <h4>{item.title}</h4>
                                    </div>

                                    {/* BACK */}
                                    <div className="flip-back">
                                        <p>{item.desc}</p>
                                    </div>

                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}
