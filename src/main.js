const BASE_URL = "https://science.nasa.gov/wp-json/wp/v2/apod-basic";

document.querySelector("#app").innerHTML = "<p>loading...</p>"


function randomDay() {
    const start = new Date('1995-06-16').getTime();
    const end = new Date().getTime();
    const randomTime = start + Math.random() * (end - start);
    return new Date(randomTime).toISOString().split('T')[0];
}

function toYYMMDD(dateStr) {
    return dateStr.replaceAll("-", "").slice(2);
}

const timeEl = document.querySelector("#timeElement");
if (timeEl) {
    timeEl.textContent = new Date().toLocaleString();
    setInterval(() => {
        timeEl.textContent = new Date().toLocaleString();
    }, 1000);
}


function loadApod(date = '') {
    document.querySelector("#app").innerHTML = "<p>loading...</p>";

    const url = date ? `${BASE_URL}/${toYYMMDD(date)}` : BASE_URL;

    fetch(url)
        .then((response) => {
            if (!response.ok) {
                throw new Error(`Request failed (${response.status})`);
            }
            return response.json();
        })
        .then((payload) => {
            const data = Array.isArray(payload) ? payload[0] : payload;
            if (!data) {
                throw new Error("No APOD entry returned.");
            }
    console.log(data);
    let media = "";
    let downloadBtn = '';

    const imageUrl = data.hdurl || data.url;

    if (data.media_type === "image" && imageUrl) {
        media = `<img src="${imageUrl}" alt="${data.title}" />`;
        downloadBtn = `
            <a href="${imageUrl}" target="_blank" rel="noopener noreferrer" class="download-btn">
                View HD Image ↗
            </a>
        `;
    } else if (data.media_type === "video" && data.url) {
        media = `<video src="${data.url}" controls></video>`;
    } else if (data.url) {
        media = `<iframe src="${data.url}" title="${data.title}" allowfullscreen></iframe>`;
    }

    const creditText = data.copyright || data.credit;
    const copyright = creditText ? `@ ${String(creditText).trim()}` : "Public Domain";





    document.querySelector("#buttonHome").innerHTML = `\
    
    <div class="buttonHome">
        <button id="today">Today</button>
        <button id="random">Random</button>
    </div>
    `

    document.querySelector("#app").innerHTML = `
    <h1>Today's APOD is:</h1>    
    <h2>${data.title}</h2>
    <p class="meta-info"><strong>Date:</strong> ${data.date} | <strong>Credit:</strong> ${copyright}</p>
        ${media}
        ${downloadBtn}
        <p>${data.explanation}</p>
    `;

    document.querySelector("#today").addEventListener("click", () => {
        loadApod(); 
    });

    document.querySelector("#random").addEventListener("click", () => {
        const randomDate = randomDay();
        loadApod(randomDate);
    });




})
.catch(err => {
    document.querySelector("#app").innerHTML = `<p>Error: ${err.message}</p>`;
});
}

loadApod();