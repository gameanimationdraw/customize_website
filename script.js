const toggleBtn = document.getElementById('theme');

toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    

    if (document.body.classList.contains('dark-mode')) {
        toggleBtn.innerText = "淺色模式";
    } else {
        toggleBtn.innerText = "深色模式";
    }
});