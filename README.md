# Product Catalog Management

A modern, full-stack application for managing product inventories, built with **Angular 19** and **Spring Boot**.

## 🌟 Features

- **Premium UI**: Uses a custom "Glassmorphism" design system with elegant gradients and blur effects.
- **Dashboard**: A clean landing page with quick access to management tools.
- **Product Management**:
  - View all products with their active status, stock level, and price.
  - Dynamically toggle product visibility ("In Catalog" vs "Hidden").
  - Visual badges for stock levels (Low, Medium, High) and Featured status.
  - Delete products with confirmation dialogs.
- **Responsive**: Fully responsive layout using CSS Grid and Flexbox.

## 📸 Screenshots

### Home Page
The application welcomes you with a clean, centered dashboard.
![Home Page](screenshots/home.png)

### Product Dashboard
Overview of your inventory stats.
![Dashboard Stats](screenshots/dashboard.png)

### Product List
Manage your items with an intuitive card-based grid.
![Products List](screenshots/products_list.png)

### Delete Confirmation
Safe deletion with user confirmation.
![Delete Confirmation](screenshots/delete_confirm.png)

## 🛠 Tech Stack

- **Frontend**: Angular 19, Bootstrap 5, Bootstrap Icons
- **Backend**: Spring Boot (Java), Spring Data JPA
- **Styling**: Custom CSS variables, Glassmorphism design system

## 🚀 Getting Started

### Prerequisites
- Node.js & npm
- JDK 17+
- Maven

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/emsi-app.git
   ```

2. **Frontend Setup**
   ```bash
   cd emsi-app
   npm install
   ng serve
   ```
   Navigate to `http://localhost:4200/`.

3. **Backend Setup**
   - Import the backend project into your IDE (IntelliJ/Eclipse).
   - Update `application.properties` with your database credentials.
   - Run the Spring Boot application.
