function filterMenu(category, button) {
            // 1. Update Active Button UI
            const buttons = document.querySelectorAll('.category-buttons button');
            buttons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            // 2. Filter Items
            const items = document.querySelectorAll('.menu-item');
            
            items.forEach(item => {
                if (category === 'all') {
                    item.style.display = 'block';
                } else {
                    // Check if the item has the class matching the category
                    if (item.classList.contains(category)) {
                        item.style.display = 'block';
                    } else {
                        item.style.display = 'none';
                    }
                }
            });
        }