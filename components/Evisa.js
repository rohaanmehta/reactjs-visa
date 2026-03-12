
export default function Evisa() {
    return (
        <>
            <section className="evisa-section" id="about">
                <div className="row" style={{display:"flex",justifyContent:"space-between"}}>
                    <h2 className="evisa-title">
                        Trending <span>E-Visa Destinations</span>
                    </h2>
                    <button className="evisa-view-btn">View All Countries</button>
                </div>
                <div className="evisa-grid evisa-grid-grid">
                </div>
            </section>
            <script src="/js/evisa.js" />
        </>
    );
}
