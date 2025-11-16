//your JS code here. If required.
const output = document.getElementById("output");
const btn = document.getElementById("download-images-button");
const loading = document.getElementById("loading");
const errorDiv = document.getElementById("error")

const images = [
  { url: "https://picsum.photos/id/237/200/300" },
  { url: "https://picsum.photos/id/238/200/300" },
  { url: "https://picsum.photos/id/239/200/300" },
];

function downloadImages(url){
	return new Promise((resolve,reject)=>{
	      const img = new Image();
		   img.src = url;

		img.onload=()=>resolve(img);
		img.onerror=()=>reject(`Failed to load image: ${url}`)
	});
}
function downloadImages() {
	output.innerHTML = "";
	errorDiv.textContent = "";
	loading.style.display = "block";

	const promises = images.map(img=>downloadImages(img.url));

	Promise.all(promises)
    .then(loadedImages => {
      loading.style.display = "none"; // hide spinner

      loadedImages.forEach(img => output.appendChild(img));
    })
    .catch(error => {
      loading.style.display = "none"; // hide spinner
      errorDiv.textContent = error; // show error message
    });
}
	btn.addEventListener("click", downloadImages);