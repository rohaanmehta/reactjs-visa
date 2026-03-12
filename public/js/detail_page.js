$(document).ready(function () {

    $(document).on('click', '.visa-box', function () {
        $('.visa-box').removeClass('active');
        $(this).addClass('active');
    });

    var urlParts = window.location.pathname.split("/");
    var countryParam = urlParts[urlParts.length - 1];

    // Convert to CAPITAL
    countryParam = countryParam.replace(/-/g, " ").toUpperCase();

    get_idp();
    function get_idp() {
        // alert(countryParam);

        $.ajax({
            url: "https://visacmsapi.riya.travel/API/API_General/GetActiveCountry?CountryIDP=00000000-0000-0000-0000-000000000000",
            method: "GET",
            data: {
                // q: searchText
            },
            success: function (response) {
                console.log("API response idp:", response);
                var matchedCountry = response.Message.find(function (item) {
                    return item.CountryName === countryParam;
                });

                if (matchedCountry) {
                    // alert(matchedCountry.CountryMasterIDP);
                    get_visa_catgory(matchedCountry.CountryMasterIDP);
                    get_visa_country_profile(matchedCountry.CountryMasterIDP);
                    get_visa_lowest_fees(matchedCountry.CountryMasterIDP);
                } else {
                    alert("Country not found");
                }
            },
            error: function (err) {
                console.error("API error:", err);
            }
        });
    }

    function get_visa_catgory(idp) {

        const VISA_PURPOSES = [
            "Business",
            "eVisa",
            "Tourist",
            "E Tourist Visa",
            "Family and Friends Visit",
            "Tourism",
            "E Business Visa"
        ];


        $.ajax({
            url: "https://visacmsapi.riya.travel/API/API_General/GetVisaCategory?PurposeIDF=00000000-0000-0000-0000-000000000000&CountryIDP=" + idp + "&CityIDF=00000000-0000-0000-0000-000000000000",
            method: "POST",
            data: {
                // q: searchText
            },
            success: function (response) {
                console.log("API response category:", response);

                for (let i = 0; i < response.Message.Master.length; i++) {
                    const purpose = response.Message.Master[i].Purpose;

                    if (VISA_PURPOSES.includes(purpose)) {
                        VISA_PURPOSES.splice(VISA_PURPOSES.indexOf(purpose), 1);

                        if (i == 0) {
                            visaBox = `<div class="visa-box active" data-purpose="${purpose}">
                            <span>🛂</span>
                                <p>${purpose}</p>
                            </div>`;
                        }else{
                               visaBox = `<div class="visa-box" data-purpose="${purpose}">
                            <span>🛂</span>
                                <p>${purpose}</p>
                            </div>`;
                        }
                        $('.visa-type').append(visaBox);
                    }
                }
            },
            error: function (err) {
                console.error("API error:", err);
            }
        });
    }

    function get_visa_country_profile(idp) {

        const keysToExclude = [
            "CountryProfileIDP",
            "CountryIDF",
            "CurrancyIDF",
            "AirportIDF",
            "CommunitieIDF",
            "NationalCarrierIDF",
            "CountryImage",
            "VisaImage",
            "Documents"
        ];


        $.ajax({
            url: "https://visacmsapi.riya.travel/API/API_General/GetProfileOfCountry?CountryIDP=" + idp,
            method: "POST",
            data: {
                // q: searchText
            },
            success: function (response) {
                console.log("API response country profile:", response);
                $('.overview-text').html((response.Message[0].AdditionalInformation).replace(/"/g, ''));

                response.Message.forEach(item => {
                    Object.entries(item).forEach(([key, value]) => {
                        // console.log(key, value);
                        if (!keysToExclude.includes(key)) {
                            $('.embassy').append(`<div class="facts-row">
                            <div class="facts-label">${key}:</div>
                            <div class="facts-value">${value}</div>
                        </div>`);
                        }
                    });
                });
            },
            error: function (err) {
                console.error("API error:", err);
            }
        });
    }

    function get_visa_lowest_fees(idp) {
        $.ajax({
            url: "https://visacmsapi.riya.travel/API/API_General/GetVisaCategory?PurposeIDF=00000000-0000-0000-0000-000000000000&CountryIDP=" + idp + "&CityIDF=00000000-0000-0000-0000-000000000000",
            method: "POST",
            data: {
                // q: searchText
            },
            success: function (response) {
                console.log("API response lowest fees:", response);
                // var matchedCountry = response.Message.find(function (item) {
                //     return item.CountryName === countryParam;
                // });

                // if (matchedCountry) {
                //     alert(matchedCountry.CountryMasterIDP);
                //     get_visa_catgory(matchedCountry.CountryMasterIDP);
                // } else {
                //     alert("Country not found");
                // }
            },
            error: function (err) {
                console.error("API error:", err);
            }
        });
    }
});