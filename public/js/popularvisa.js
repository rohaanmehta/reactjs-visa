$(document).ready(function () {
    popularvisa();

    function popularvisa() {
        // return;
        const staticCountries = [
            "SINGAPORE",
            "VIETNAM",
            "UNITED ARAB EMIRATES",
            "UNITED STATES of AMERICA",
            "UNITED KINGDOM",
            "JAPAN",
            "EGYPT",
            "SOUTH KOREA",
            "GEORGIA",
            "SAUDI ARABIA",
            "KUWAIT",
            "BAHRAIN",
            "SRI LANKA",
            "PHILIPPINES",
            "FRANCE",
            "SWITZERLAND",
            "AUSTRIA",
            "SPAIN",
            "AUSTRALIA",
            "NEW ZEALAND"
        ];
        // alert();

        $.ajax({
            url: "https://visacmsapi.riya.travel/API/API_General/GetCountryB2C?CountryIDP=00000000-0000-0000-0000-000000000000",
            method: "GET",
            data: {
                // q: searchText
            },
            success: function (response) {
                console.log("API response popular:", response);
                const list = $(".popular-grid");
                // list.empty();
                // const fallbackImage = "https://riya-b2c.s3.ap-south-1.amazonaws.com/wp-content/uploads/2025/07/20250703_101636_AUSTRALIA-1.png";
                // var i = 0;
                $.each(response.Message, function (index, item) {

                    const countryName = item.CountryName;

                    // ✅ ONLY check against JS array
                    if (staticCountries.includes(countryName)) {
                        // console.log("API response:", item);

                        // i++;
                        // console.log(i);
                        const extraClass = "";

                        const html = `<a href="/e-visa/${item.CountryName
                                .toLowerCase()}">
                            <div class="city-card">
                                <img
                                src="https://images.unsplash.com/photo-1505761671935-60b3a7427bad"
                                alt="https://images.unsplash.com/photo-1505761671935-60b3a7427bad"
                                class="city-image"
                                />

                                <div class="flag-badge">
                                    <img
                                        src="https://flagcdn.com/w40/${item.CountryCode.toLowerCase()}.png"
                                        alt="https://flagcdn.com/w40/${item.CountryCode.toLowerCase()}.png"
                                    />
                                </div>

                                <div class="city-overlay">
                                    <h3>${item.CountryName}</h3>
                                    <p></p>
                                    <button class="visa-btn">Apply Now</button>
                                </div>
                            </div>
                            </a>
                            `;
                        list.append(html);
                    }
                    // $('.city-card-hidden').hide();
                });
            },
            error: function (err) {
                console.error("API error:", err);
            }
        });
    }

    // $('.evisa-view-btn').on('click', function() {
    //     if($(this).text() === 'View All Countries') {
    //         $('.city-card-hidden').show();
    //         $(this).text('View Less Countries');
    //     } else {
    //         $('.city-card-hidden').hide();
    //         $(this).text('View All Countries');
    //     }
    // });
});