document.getElementById('journeyBtn').addEventListener('click', () => {
    document.body.classList.add('fade-out');
    
    setTimeout(() => {
        window.location.href = "journey.html"; // ubah ke halaman tujuanmu
    }, 800);
});

document.body.addEventListener('animationend', () => {
    document.body.classList.remove('fade-out');
});
