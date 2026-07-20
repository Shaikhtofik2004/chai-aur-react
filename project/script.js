// const loadBtn = document.querySelector('#loadBtn');
// const photoContainer = document.querySelector('#photoContainer');
// const loader = document.querySelector('#loader');

// async function fetchPhotos() {
//     try {
//         loader.classList.remove('hidden');
//         photoContainer.innerHTML = "";

//         const response = await fetch('https://jsonplaceholder.typicode.com/photos');

//         if (!response.ok) {
//             throw new Error("Failed to fetch data");
//         }

//         const data = await response.json();

//         const photos = data.slice(0, 20);

//         photos.forEach((item) => {
//             const card = document.createElement('div');
//             card.className = 'card';
//             card.innerHTML = `
//                 <img src="${item.thumbnailUrl}" alt="${photo.title} >
//                 <h3>${item.title}</h3>
//         `;

//             photoContainer.appendChild(card);
//         });
//     } catch (error) {
//         photoContainer.innerHTML = `
//             <h2>${error.message}</h2>
//         `
//     } finally {
//         loader.classList.add('hidden');
//     }
// }


// loadBtn.addEventListener('click', fetchPhotos);

// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++




const loadBtn = document.getElementById("loadBtn");
const photoContainer = document.getElementById("photoContainer");
const loader = document.getElementById("loader");

async function fetchPhotos() {

    try {

        loader.classList.remove("hidden");
        photoContainer.innerHTML = "";

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/photos"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch data");
        }

        const data = await response.json();

        const photos = data.slice(0, 20);

        photos.forEach((photo) => {

            const card = document.createElement("div");
            card.className = "card";

            card.innerHTML = `
                <img src="${photo.thumbnailUrl}" alt="${photo.title}">
                <h3>${photo.title}</h3>
            `;

            photoContainer.appendChild(card);

        });

    } catch (error) {

        photoContainer.innerHTML = `
            <h2>${error.message}</h2>
        `;

    } finally {

        loader.classList.add("hidden");

    }

}

loadBtn.addEventListener("click", fetchPhotos);