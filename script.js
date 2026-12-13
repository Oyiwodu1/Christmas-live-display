
// Find the snow container inside the phone
const snowContainer = document.getElementById("snow-container");

// Number of snowflakes
const snowflakeCount = 65;

// Create the snowflakes
for (let i = 0; i < snowflakeCount; i++) {

    const snowflake = document.createElement("span");

    // Give each snowflake its CSS class
    snowflake.classList.add("snowflake");

    // Random horizontal position inside the phone
    snowflake.style.left = Math.random() * 100 + "%";

    // Random snowflake size
    const size = Math.random() * 4 + 2;

    snowflake.style.width = size + "px";
    snowflake.style.height = size + "px";

    // Random falling speed
    snowflake.style.animationDuration =
        (Math.random() * 7 + 5) + "s";

    // Random starting delay
    snowflake.style.animationDelay =
        Math.random() * -12 + "s";

    // Add the snowflake to the phone
    snowContainer.appendChild(snowflake);
}
