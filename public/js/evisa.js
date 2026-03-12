$(document).ready(function () {
    evisa();
    
    function evisa() {

        // const staticCountries = [
        //     "france",    
        //     "dubai",
        //     "singapore",
        //     "japan",
        //     "australia",
        //     "egypt"
        // ];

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


        $.ajax({
            url: "https://visacmsapi.riya.travel/API/API_General/GetTrendingCountry",
            method: "GET",
            data: {
                // q: searchText
            },
            success: function (response) {
                const list = $(".evisa-grid-grid");
                list.empty();
                const fallbackImage = "https://riya-b2c.s3.ap-south-1.amazonaws.com/wp-content/uploads/2025/07/20250703_101636_AUSTRALIA-1.png";
                var i = 0;
                $.each(response.Message, function (index, item) {

                    const countryName = item.CountryName;

                    // ✅ ONLY check against JS array
                    if (staticCountries.includes(countryName)) {
                        // console.log("API response:", item);

                        i++;
                        // console.log(i);
                        const extraClass = i > 8 ? "city-card-hidden" : "";

                        const html = `<a href="/e-visa/${item.CountryName
                                .toLowerCase()}">
                                        <div class="city-card ${extraClass}">
                                            <img
                                            src="${item.TrendingCountryImage || fallbackImage}"
                                            alt="${item.CountryName}"
                                            class="city-image"
                                            />

                                            <div class="city-overlay">
                                            <h3>${item.CountryName}</h3>
                                            <p>E-Visa Available</p>
                                            </div>
                                        </div>
                                    </a>
                            `;
                        list.append(html);
                    }
                    $('.city-card-hidden').hide();
                });

            },
            error: function (err) {
                console.error("API error:", err);
            }
        });
    }

    $('.evisa-view-btn').on('click', function() {
        if($(this).text() === 'View All Countries') {
            $('.city-card-hidden').show();
            $(this).text('View Less Countries');
        } else {
            $('.city-card-hidden').hide();
            $(this).text('View All Countries');
        }
    });
});