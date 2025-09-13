document.addEventListener('DOMContentLoaded', () => {
  const menuItems = document.querySelectorAll('.menu li');
  const tabs = document.querySelectorAll('.tab');

  menuItems.forEach(item => {
    item.addEventListener('click', () => {
      const target = item.getAttribute('data-tab');

      tabs.forEach(tab => {
        tab.classList.remove('active');
      });

      document.getElementById(target).classList.add('active');
    });
  });
});
