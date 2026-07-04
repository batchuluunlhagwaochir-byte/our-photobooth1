// 4. Capture Photo (With cool Flash animation)
captureBtn.addEventListener('click', () => {
    const booth = document.getElementById('booth');
    
    // Add flash class
    booth.style.opacity = '0.3';
    setTimeout(() => { booth.style.opacity = '1'; }, 150);

    const ctx = canvas.getContext('2d');
    const videoWidth = 640;
    const videoHeight = 480;
    canvas.width = videoWidth * 2 + 30;
    canvas.height = videoHeight + 40;

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.save();
    ctx.translate(videoWidth + 10, 20);
    ctx.scale(-1, 1);
    ctx.drawImage(localVideo, -videoWidth, 0, videoWidth, videoHeight);
    ctx.restore();

    ctx.save();
    ctx.translate(videoWidth * 2 + 20, 20);
    ctx.scale(-1, 1);
    ctx.drawImage(remoteVideo, -videoWidth, 0, videoWidth, videoHeight);
    ctx.restore();

    const dataUrl = canvas.toDataURL('image/png');
    downloadablePhoto.src = dataUrl;
    downloadLink.href = dataUrl;
    
    resultContainer.style.display = 'block';
});