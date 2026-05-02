# Campus Canteen - Web Design Project

## 📋 Project Overview

Campus Canteen is a modern, responsive web application for a campus food ordering system. It provides students with an easy way to browse menu items, read food-related blog posts, learn about the canteen, and place orders online.

**Foundation Year Project** - Developed as part of web design curriculum

---

## 🎯 Features

### 1. **Home Page (index.html)**
- Eye-catching hero section with call-to-action
- Featured article section
- Category-based menu filtering
- Responsive grid layout for menu items
- Complete footer with operating hours

### 2. **Shop Page (foodHub.html)**
- Complete menu with 12+ food items
- Advanced filtering by category (Breakfast, Lunch, Snacks, Drinks)
- Search functionality to find menu items
- Item details with prices and ratings
- Add to cart functionality
- Responsive card design

### 3. **Blog Page (blog.html)**
- Featured article section
- 8 blog posts in a responsive grid
- Blog categories (Nutrition, Recipes, Behind the Scenes, etc.)
- Newsletter subscription form
- Read more links to articles

### 4. **About Page (card.html)**
- Company story and mission
- Mission & values section with 4 cards
- Statistics section (2000+ students served, 50+ items, etc.)
- Timeline of company journey
- Team member profiles
- Why choose us section

### 5. **Contact Page (Contact.html)**
- Contact information cards (Location, Phone, Email, Hours)
- Complete contact form with validation
- Map integration
- FAQ section with toggle functionality
- Multiple communication channels

### 6. **Navigation & Footer**
- Fixed responsive navigation bar
- Mobile hamburger menu
- Consistent footer across all pages
- Operating hours display
- Social media links

---

## 🛠️ Technology Stack

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Responsive design with media queries
- **Bootstrap 4.1.3** - UI framework
- **Tailwind CSS** - Utility-first styling
- **JavaScript (ES6+)** - Interactive functionality
- **Font Awesome 6.4.0** - Icons and visual elements

### Features Implemented
- Responsive design (Mobile, Tablet, Desktop)
- Mobile-first approach
- Smooth animations and transitions
- Form validation
- Menu filtering and search
- Shopping cart functionality (localStorage)
- FAQ toggle system

---

## 📁 Project Structure

```
frontend/
├── HTML/
│   ├── index.html           # Home page
│   ├── foodHub.html         # Shop page
│   ├── blog.html            # Blog page
│   ├── card.html            # About page
│   ├── Contact.html         # Contact page
│   ├── AddToMenu.html       # Add to menu page
│   ├── Readmore.html        # Read more page
│   └── viewfood.html        # View food details
│
├── CSS/
│   ├── style.css            # Main styles
│   ├── blog.css             # Blog styling
│   ├── categories.css       # Category styles
│   ├── menu.css             # Menu styles
│   ├── card.css             # Card styles
│   ├── foodHub.css          # Shop page styles
│   ├── contact.css          # Contact page styles
│   └── Readmore.css         # Read more page styles
│
├── JS/
│   ├── java.js              # Main JavaScript
│   ├── foodHub.js           # Shop page specific JS
│   └── test.js              # Testing utilities
│
└── img/
    ├── add_rice.jpg
    ├── add_ricepork.jpg
    ├── bread.jpg
    ├── donut.jpg
    ├── coffe.jpg
    ├── cocacola.jpg
    ├── fanta.jpg
    ├── japannoddle.jpg
    ├── noddle.jpg
    ├── pancake.jpg
    ├── ricepork.jpg
    ├── sandwich.jpg
    ├── sprite.jpg
    └── [other food images]
```

---

## 🎨 Color Scheme

- **Primary Green**: #10b981 (Campus Canteen brand color)
- **Dark Green**: #059669 (Hover/active state)
- **Orange**: #f97316 (Call-to-action buttons)
- **White**: #ffffff (Background)
- **Dark Gray**: #333333 (Text)
- **Light Gray**: #f8f9fa (Sections)

---

## ✨ Key Improvements Made

### Page Enhancements
1. **Complete Home Page**
   - Added professional hero section
   - Improved menu item cards with hover effects
   - Fixed footer with real-time hours display

2. **Enhanced Shop Page**
   - Added search functionality
   - Improved filtering with category buttons
   - Better visual hierarchy and spacing

3. **Professional Blog Page**
   - Complete blog post cards with images
   - Tag system for categorization
   - Newsletter subscription section

4. **New About Page**
   - Replaced old cart page with proper About content
   - Added company story, mission, values
   - Included team profiles and timeline

5. **Improved Contact Page**
   - Professional form with validation
   - Multiple contact methods displayed
   - FAQ section with toggle functionality
   - Map integration

### Technical Improvements
- Fixed CSS file paths and removed invalid references
- Implemented responsive design for all screen sizes
- Added proper Bootstrap integration
- Created comprehensive JavaScript functionality
- Improved form validation
- Added smooth animations and transitions

---

## 🚀 How to Use

### 1. **Running the Project**
Simply open the HTML files in a web browser. The project is static HTML/CSS/JS, so no server setup is required.

```
Open: frontend/HTML/index.html in your browser
```

### 2. **Navigating the Site**
- **Home**: Main landing page with featured items
- **Shop**: Browse and explore all menu items
- **Blog**: Read food-related articles and tips
- **About**: Learn more about Campus Canteen
- **Contact**: Get in touch and find location

### 3. **Menu Filtering**
- Click on category buttons to filter menu items
- Use the search box to find specific items
- Click "Add to Cart" to add items to your cart

### 4. **Contact Form**
- Fill in all required fields (*)
- Select a subject from the dropdown
- Check the terms agreement
- Click "Send Message"

---

## 📱 Responsive Breakpoints

- **Mobile**: < 576px (1 column layout)
- **Tablet**: 576px - 768px (2-3 column layout)
- **Large Tablet**: 768px - 1024px (3 column layout)
- **Desktop**: > 1024px (4 column layout)

---

## 🔧 JavaScript Functions

### Main Functions
- `initializeNavigation()` - Initialize mobile menu
- `initializeFooter()` - Display current operating hours
- `filterMenu(category, button)` - Filter menu items by category
- `handleContactFormSubmit(event)` - Handle contact form submission
- `initializeSearch()` - Enable search functionality
- `ShoppingCart` - Class for managing shopping cart

### Utility Functions
- `formatPrice(price)` - Format price as currency
- `getCurrentTime()` - Get current time
- `formatDate(date)` - Format dates
- `smoothScroll(target)` - Smooth scroll to element

---

## 📝 Form Validations

### Contact Form
- Full name: Required
- Email: Required, must be valid email format
- Subject: Required
- Message: Required
- Terms: Must be checked

### Error Handling
- Invalid emails are caught and user is notified
- Empty fields show error messages
- Success messages display after submission

---

## 🎯 Future Enhancements

1. **Backend Integration**
   - Node.js/Express server
   - MongoDB database
   - User authentication

2. **Advanced Features**
   - Real shopping cart with checkout
   - Payment processing
   - Order tracking
   - User accounts
   - Reviews and ratings

3. **Performance**
   - Image optimization
   - Lazy loading
   - Caching strategy
   - CDN integration

4. **SEO Optimization**
   - Meta tags
   - Schema markup
   - Sitemap.xml
   - robots.txt

---

## 🐛 Known Issues & Fixes

### Fixed Issues
✓ Invalid CSS file paths corrected
✓ Bootstrap CDN links fixed
✓ Navigation responsive issues resolved
✓ Footer layout improved
✓ Form validation enhanced

### To Address (Future)
- Add actual API integration for menu items
- Implement backend form handling
- Add image optimization
- Improve accessibility (ARIA labels)

---

## 📖 Browser Compatibility

- Chrome (Latest)
- Firefox (Latest)
- Safari (Latest)
- Edge (Latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

---

## 👥 Team & Credits

**Developed by**: Foundation Year Web Design Students  
**Project Date**: 2024-2026  
**Institution**: Campus University

---

## 📄 License

This project is created for educational purposes as part of the foundation year web design curriculum.

---

## 📞 Support & Contact

For questions or issues about this project:
- Email: canteen@campus.edu
- Phone: +1-800-CANTEEN
- Location: Building A, Ground Floor, Campus Main Street

---

## ✅ Checklist of Completed Features

- [x] Home page with hero section
- [x] Shop page with filtering
- [x] Blog page with articles
- [x] About page with company info
- [x] Contact page with form
- [x] Responsive design
- [x] Mobile navigation
- [x] Menu filtering system
- [x] Search functionality
- [x] Contact form validation
- [x] Footer with hours display
- [x] Professional styling
- [x] JavaScript functionality
- [x] Image integration
- [x] Animation effects

---

**Last Updated**: May 2, 2026  
**Version**: 1.0 - Complete Edition