
  const ctx = document.getElementById('myChart');

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Class1', 'Class2', 'Class3', 'Class4', 'Class5', 'Class6'],
      datasets: [{
        label: ' % Percentage ',
        data: [67, 87, 30, 70, 45, 20],
        backgroundColor: '#66cdaa',
        borderColor: '#66cdaa', 
        borderWidth: 1
      }]
    },
    options: {
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });
