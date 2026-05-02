function footerTime(){
    const hour = new Date().getHours();
     const open= 7
     const close=  15
     const Isopen= hour>=open && hour<= close ? "We are Open": "We Are Closed Now"    


  document.getElementById("Isopen").textContent = Isopen;
    document.getElementById("openTime").textContent = open;
  document.getElementById("closeTime").textContent = close;

  
}


footerTime();

  const menuBtn = document.getElementById("menu-btn");
  const navLinks = document.getElementById("nav-links");

  menuBtn.onclick = () => {
    navLinks.classList.toggle("active");
  };



//  menu category java logic using filter

    function filterMenu(category, btn) {
      const items = document.querySelectorAll('.menu-item');
      const buttons = document.querySelectorAll('.category-buttons button');

      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      items.forEach(item => {
        if (category === 'all' || item.classList.contains(category)) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    }
    

   