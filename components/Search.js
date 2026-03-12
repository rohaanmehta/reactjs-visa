import Script from "next/script";
import { useState } from "react";

export default function Search() {
    const [value, setValue] = useState("");
    const [open, setOpen] = useState(false);

    // const [countries, setCountries] = useState([
    //     "Egypt",
    //     "Australia",
    //     "Austria",
    //     "Bahrain",
    //     "France",
    //     "Georgia",
    //     "Japan",
    //     "Kuwait",
    //     "Singapore",
    // ]);

    // const filtered = countries.filter((c) =>
    //     c.toLowerCase().includes(value.toLowerCase())
    // );

    return (
        <>
            {/* ================= STYLES ================= */}
            <style>{`
        .visa-bg {
          background-image: url("	https://ui.b2c.riya.travel/wp-content/themes/RiyaTravels/assets/images/banner-visa-main.jpg");
          background-size: cover;
          background-position: center;
          padding: 80px 20px;
        }

        .visa-card {
          max-width: 1100px;
          margin: auto;
          background: rgba(255,255,255,0.75);
          border-radius: 26px;
          padding: 35px;
          margin-top:40px;
          box-shadow: 0 30px 60px rgba(0,0,0,0.2);
        }

        .visa-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 25px;
        }

        .visa-top h3 {
          margin: 0;
        }

        .top-btn {
          background: #ff2b2b;
          color: #fff;
          border: none;
          padding: 10px 20px;
          border-radius: 25px;
          cursor: pointer;
        }

        .label {
          font-size: 13px;
          font-weight: 600;
          margin-bottom: 6px;
        }

        .search-row {
          display: flex;
          gap: 15px;
          position: relative;
        }

        .search-input {
          flex: 1;
          padding: 4px;
          font-size: 18px;
          font-weight: 400;
          padding-left:10px;
          border-radius: 14px;
          border: 2px solid #e3e3e3;
        }

        .search-btn {
          padding: 0 35px;
          background: #ff2b2b;
          color: #fff;
          border: none;
          font-size: 16px;
          font-weight: 600;
          border-radius: 14px;
          cursor: pointer;
        }

        /* DROPDOWN */
        .dropdown {
          position: absolute;
          top: 75px;
          left: 0;
          right: 0;
          background: #fff;
          border-radius: 14px;
          box-shadow: 0 15px 40px rgba(0,0,0,0.2);
          overflow: hidden;
          z-index: 10;
        }

        .dropdown-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 10px 22px;
          cursor: pointer;
          transition: 0.25s;
        }

        .dropdown-item:hover {
          background: #f5f8ff;
        }

        .left {
          display: flex;
          align-items: center;
          gap: 12px;
          font-weight: 600;
        }

        .icon2 {
          font-size: 22px;
        }

        .right {
          color: #777;
          font-size: 14px;
        }

        @media(max-width: 768px) {
          .search-row {
            flex-direction: column;
          }
          .search-btn {
            height: 55px;
          }
        }
      `}</style>

            {/* ================= UI ================= */}
            <div className="visa-bg">
                <div className="visa-card">
                    <div className="visa-top">
                        <h3>Get Your Visas Right on Time with Us</h3>
                        <button className="top-btn">Enquire now</button>
                    </div>

                    <div className="label">COUNTRY</div>

                    <div className="search-row">
                        <input
                            className="search-input"
                            placeholder="Search destination"
                            value={value}
                            onChange={(e) => {
                                setValue(e.target.value);
                                setOpen(true);
                            }}
                            onFocus={() => setOpen(true)}
                        />

                        <button className="search-btn">Search</button>

                        {open && value && (
                            <div className="dropdown">
                                {/* {filtered.map((c, i) => (
                                    <div
                                        key={i}
                                        className="dropdown-item"
                                        onClick={() => {
                                            setValue(c);
                                            setOpen(false);
                                        }}
                                    >
                                        <div className="left">
                                            <span className="icon2">📍</span>
                                            {c.toUpperCase()}
                                        </div>
                                        <div className="right">Country</div>
                                    </div>
                                ))} */}
                            </div>
                        )}
                    </div>
                </div>
            </div>
            <script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>
            <script src="/js/search.js" />
        </>
    );
}
