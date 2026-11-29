const API_KEY = import.meta.env.VITE_NASA_API_KEY;

document.querySelector("#app").innerHTML = "<p>loading...</p>"


function randomDay() {
    const start = new Date('1995-06-16').getTime();
    const end = new Date().getTime();
    const randomTime = start + Math.random() * (end - start);
    return new Date(randomTime).toISOString().split('T')[0];
}



function loadApod(date = '') {
    document.querySelector("#app").innerHTML = "<p>loading...</p>";

    const url = date 
        ? `https://api.nasa.gov/planetary/apod?api_key=${API_KEY}&date=${date}`
        : `https://api.nasa.gov/planetary/apod?api_key=${API_KEY}`;

    fetch(url)
    .then(response => response.json())

.then(data => {
    console.log(data);
    let media;
    let downloadBtn = '';

    const fullResUrl = data.hdurl || data.url;

    if (data.media_type === "image") {
        media = `<img src="${data.url}" alt="${data.title}" />`;

        downloadBtn = `
<a href="${fullResUrl}" target="_blank" rel="noopener noreferrer" class="download-btn">
                View HD Image ↗
            </a>
        `;
    } else {
        media = `<video src="${data.url}"  controls></video>`
    }

    const copyright = data.copyright ? `@ ${data.copyright.trim()}`: 'Public Domain';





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




        setInterval(function () {
        document.querySelector("#timeElement").innerHTML = new Date().toLocaleString();
        }, 1000);




})
.catch(err => {
    document.querySelector("#app").innerHTML = `<p>Error: ${err.message}</p>`;
});
}

loadApod();