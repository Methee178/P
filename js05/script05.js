const response = await fetch('https://fakestoreapi.com/products');
const data = await response.json();

data.forEach(p => {
  const li = document.createElement('li');
  li.innerHTML = `<strong>${p.title}</strong><br>💰 ${p.price} USD`;
  list.appendChild(li);
});

const categoryCount = {};
data.forEach(p => {
  categoryCount[p.category] = (categoryCount[p.category] || 0) + 1;
});

new Chart(chartCanvas, {
  type: 'pie',
  data: {
    labels: Object.keys(categoryCount),     // เช่น ['electronics', 'jewelery', ...]
    datasets: [{
      label: 'จำนวน',
      data: Object.values(categoryCount),   // เช่น [5, 3, 6, ...]
      backgroundColor: ['#ff6384', '#36a2eb', '#ffce56', '#6c5ce7']
    }]
  },
  options: {
    responsive: true
  }
});
