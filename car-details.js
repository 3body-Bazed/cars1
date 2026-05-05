const car = JSON.parse(localStorage.getItem("selectedCar"));

if (car) {
    document.getElementById("car-name").textContent = car.name;
    document.getElementById("model").textContent = car.model;
    document.getElementById("engine").textContent = car.engine;
    document.getElementById("price").textContent = car.price;
    document.getElementById("car-image").src = car.image;
     const themeToggleBtn = document.getElementById('theme-toggle');
        const themeIcon = themeToggleBtn.querySelector('i');

        if(localStorage.getItem('theme') === 'light') {
            document.body.classList.add('light-mode');
            themeIcon.classList.replace('fa-moon', 'fa-sun');
        }

        themeToggleBtn.addEventListener('click', (e) => {
            e.preventDefault(); 
            
            document.body.classList.toggle('light-mode');
            
            if(document.body.classList.contains('light-mode')) {
                themeIcon.classList.replace('fa-moon', 'fa-sun');
                localStorage.setItem('theme', 'light');
            } else {
                themeIcon.classList.replace('fa-sun', 'fa-moon');
                localStorage.setItem('theme', 'dark');
            }
        });
}