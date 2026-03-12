
const VisaDetails = ({ country = "Vietnam" }) => {
    return (<>
        <section
            className="visa-hero"
            style={{
                backgroundImage:
                    "url('https://images.unsplash.com/photo-1506973035872-a4f23f3ba9e2')",
            }}
        >
            <div className="overlay" />

            {/* Search */}
            <div className="search-box">
                <input
                    type="text"
                    placeholder="Hey Traveller, search your destination"
                />
                <button>Search</button>
            </div>

            {/* Breadcrumb */}
            <div className="breadcrumb">
                Home <span>/</span> Visa <span>/</span> {country}
            </div>

            {/* Country Title */}
            <h1 className="country-title"> {country}</h1>

            {/* Estimate Card */}
            <div className="estimate-card">
                <div className="icon">⏱</div>
                <div>
                    <p>Estimated Days</p>
                    <strong>3</strong>
                </div>
            </div>
        </section>
        <div className="visa-page">

            {/* LEFT CONTENT */}
            <div className="visa-left">

                {/* Tabs */}
                <div className="tabs">
                    <button className="active" >
                        <a href="#overview">Overview</a></button>
                    <button >
                        <a href="#visatypes">Visa Types</a></button>
                    <button >
                        <a href="#documents">Documents</a> </button>
                    <button >
                        <a href="#embassy">Embassy</a></button>
                </div>

                {/* Overview */}
                <div className="card highlight" id="overview">
                    <strong><h3>Overview</h3></strong>
                    <p class="overview-text"></p>
                </div>

                {/* Visa Type */}
                <div className="card highlight" id="visatypes">
                    <strong>Visa Type</strong>
                    <p className="processing-subtitle">
                        Kindly select your preferred visa type as per the requirement</p>
                    <div className="visa-type">
                        {/* <div className="visa-box active">
                            <span>🛂</span>
                            <p>eVisa</p>
                        </div> */}
                    </div>
                </div>

                {/* Requirements */}
                <div className="card highlight">
                    <strong>Basic requirement to get {country} Visa</strong>
                    <p className="processing-subtitle">
                        Submit all the essential documents for a smooth visa processing</p>
                    <div className="requirements">
                        <div>📘 Passport</div>
                        <div>📸 Photo</div>
                        <div>📄 Documents</div>
                        <div>🏦 Bank Statement</div>
                    </div>
                </div>

                {/* Processing Time */}

                <div className="card highlight">
                    <h3 className="processing-title">Processing Times</h3>
                    <p className="processing-subtitle">
                        Get all the information regarding the Embassy Consultation.
                    </p>

                    <div className="processing-card">
                        <div className="processing-icon">⏱️</div>

                        <div>
                            <div className="processing-label">
                                Standard Processing Time
                            </div>

                            <div className="processing-date">
                                Estimated Date{" "}
                                <span className="processing-days">90 Working days</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Embassy */}
                <div class="card highlight">
                    <h2 class="processing-title">Embassy</h2>

                    <div className="facts-card embassy">
                        <h3 className="facts-title"> {country} Facts and Figures</h3>
                    </div>
                </div>
            </div>

            <div className="visa-right">

                <div className="sidebar-card">
                    <h3>Visa for {country}</h3>

                    <div className="price-row">
                        <span>Starting from</span>
                        <strong>USD 26</strong>
                    </div>

                    <input placeholder="First Name" />
                    <input placeholder="Last Name" />
                    <input placeholder="Phone" />
                    <input placeholder="Email" />
                    <textarea placeholder="Message" />

                    <button className="submit-btn">Send Message</button>
                </div>

                <div className="sidebar-card help">
                    <h4>Need Help?</h4>
                    <p>📞 +91-99999-99999</p>
                    <p>📧 support@visa.com</p>
                </div>

            </div>
        </div>
    </>
    );
};

export default VisaDetails;
