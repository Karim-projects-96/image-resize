let resizedImages = [];

function resizeImages() {
    const files = document.getElementById('upload').files;

    if (files.length === 0) {
        alert("Please upload images!");
        return;
    }

    resizedImages = []; // reset
    const output = document.getElementById("output");
    output.innerHTML = "";

    Array.from(files).forEach((file, index) => {

        const reader = new FileReader();

        reader.onload = function(e) {
            const img = new Image();
            img.src = e.target.result;

            img.onload = function() {

                let maxWidth = 1920;
                let maxHeight = 1920;

                let width = img.width;
                let height = img.height;

                if (width > maxWidth || height > maxHeight) {
                    let ratio = Math.min(maxWidth / width, maxHeight / height);
                    width *= ratio;
                    height *= ratio;
                }

                let canvas = document.createElement("canvas");
                let ctx = canvas.getContext("2d");

                canvas.width = width;
                canvas.height = height;

                ctx.drawImage(img, 0, 0, width, height);

                let quality = 0.9;
                let dataUrl, sizeKB;

                do {
                    dataUrl = canvas.toDataURL("image/jpeg", quality);
                    sizeKB = Math.round((dataUrl.length * 3) / 4 / 1024);
                    quality -= 0.05;
                } while (sizeKB > 250 && quality > 0.05);

                while (sizeKB < 150 && quality < 1) {
                    quality += 0.02;
                    dataUrl = canvas.toDataURL("image/jpeg", quality);
                    sizeKB = Math.round((dataUrl.length * 3) / 4 / 1024);
                }

                // Save for ZIP
                resizedImages.push({
                    name: `Scan_000${index + 1}.jpg`,
                    data: dataUrl.split(',')[1] // base64 only
                });

                // Preview
                const div = document.createElement("div");
                div.innerHTML = `
                    <p>Image ${index + 1} - ${sizeKB} KB</p>
                    <img src="${dataUrl}" style="max-width:150px"><br><br>
                `;
                document.getElementById("output").appendChild(div);
            };
        };

        reader.readAsDataURL(file);
    });
}

function downloadAll() {
    if (resizedImages.length === 0) {
        alert("No images to download!");
        return;
    }

    resizedImages.forEach((img, index) => {
        const a = document.createElement("a");
        a.href = "data:image/jpeg;base64," + img.data;
        a.download = img.name || `Scan_000${index + 1}.jpg`;

        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    });
}
resizedImages.push({
    name: `Scan_000${index + 1}.jpg`,
    data: dataUrl.split(',')[1]
});
