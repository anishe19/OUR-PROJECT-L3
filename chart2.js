document.addEventListener("DOMContentLoaded", function () {
    const canvas = document.getElementById('myChart2');
    canvas.width = 500; 
    canvas.height = 400; 
    const ctx = canvas.getContext('2d');

    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Admin', 'Students', 'Teachers', 'Class4'],
            datasets: [{
                label: 'Percentage',
                data: [30, 50, 15, 5],
                backgroundColor: ['#ADD8E6', '#8B008B', '#F08080', '#CD5C5C'],
                borderColor: '#ffffff',
                borderWidth: 2
            }]
        },
        options: {
            responsive: false, 
            cutout: '55%', 
            layout: {
                padding: 20 
            },
            plugins: {
                legend: {
                    position: 'top'
                }
            }
        }
    });
});
document.addEventListener("DOMContentLoaded", function () {
    const menuToggle = document.querySelector(".menu-toggle");
    const navMenu = document.querySelector(".top-bar nav");

    menuToggle.addEventListener("click", function () {
        navMenu.style.display = (navMenu.style.display === "flex") ? "none" : "flex";
    });
});