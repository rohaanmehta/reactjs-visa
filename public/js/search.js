$(document).ready(function () {
    let typingTimer;
    const delay = 400; // milliseconds

    $(".search-input").on("keyup", function () {
        const query = $(this).val().trim();

        clearTimeout(typingTimer);

        if (query.length > 2) {
            typingTimer = setTimeout(function () {
                callSearchApi(query);
            }, delay);
        }
    });

    function callSearchApi(searchText) {
        $.ajax({
            url: "https://visacmsapi.riya.travel/API/API_General/GetActiveCountry", // 🔁 replace with your API
            method: "GET",
            data: {
                q: searchText
            },
            success: function (response) {
                console.log("API response:", response);
                const list = $(".dropdown");
                list.empty(); // clear old results




                $.each(response.Message, function (index, item) {

                    const countryName = item.CountryName.toLowerCase();
                    // ✅ partial match (not full match)
                    if (countryName.includes(searchText)) {
                        const html = `
                        <div class="dropdown-item"><div class="left"><span class="icon2">📍</span><span class="country-name">${item.CountryName}</span></div><div class="right">Country</div></div>
                        `;
                        list.append(html);
                    };
                });
            },
            error: function (err) {
                console.error("API error:", err);
            }
        });
    }

    $(document).on('click', '.country-name', function () {
        // alert();
        const selectedCountry = $(this).text();
        $('.search-input').val(selectedCountry);
        $('.dropdown').empty();
    });
});