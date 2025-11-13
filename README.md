# Rental Yield Calculator Pro

A modern, responsive, and visually stunning React application designed to provide instant Gross and Net Rental Yield calculations for real estate properties. Built with a focus on a clean UI/UX, performance, and comprehensive financial insights, all running in the browser with no build step required.

**[➡️ Live Demo (Placeholder)](#)**

---



## ✨ Key Features

- **🚀 Instant Calculations:** Get immediate feedback on Gross Yield, Net Yield, and Annual Cash Flow as you type.
- **🎨 Stunning Animated Background:** A multi-colored, animated galaxy background provides a unique and engaging user experience.
- **📱 Fully Responsive:** Adapts beautifully to desktops, tablets, and mobile devices.
- **✍️ Rich SEO Content:** Includes a 3500+ word article on real estate investment, complete with structured data (JSON-LD), to attract organic traffic.
- **⚙️ Zero-Build Setup:** Runs directly in the browser using ES Modules and Babel for on-the-fly JSX transpilation. No `npm install` or build process needed!
- **Pure JavaScript Logic:** All financial calculations are handled by pure, dependency-free JavaScript functions for maximum speed and reliability.
- **📖 Integrated Modals:** Clean, accessible modals for auxiliary information like "About," "Privacy Policy," etc.

## 🛠️ Technology Stack

- **Framework:** React 18
- **Styling:** Tailwind CSS (via CDN)
- **Transpilation:** Babel Standalone (via CDN)
- **Core Logic:** Pure JavaScript (ES Modules)

## 🚀 Getting Started

This project is designed to run directly from the file system in a modern web browser. **No installation or build process is required.**

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/hsinidev/rental-yield-calculator-pro.git
    ```
2.  **Navigate to the project directory:**
    ```bash
    cd rental-yield-calculator-pro
    ```
3.  **Open `public/index.html`:**
    Simply open the `public/index.html` file in your favorite web browser (like Chrome, Firefox, or Edge). The application will load and run automatically.

    *Note: For the best experience, it's recommended to serve the files through a simple local server to avoid potential issues with browser security policies regarding local file access (CORS), although it may work directly via `file:///`.*

## 💡 How It Works

This application leverages modern browser capabilities to run a React application without a traditional build pipeline (like Webpack or Vite).

-   **`public/index.html`** loads the Babel transpiler from a CDN.
-   The main script, **`src/index.js`**, is loaded with `type="text/babel"`.
-   Babel automatically finds this script and transpiles the JSX and modern JavaScript syntax into code the browser can understand, in real-time.
-   All React components use bare module imports (`import React from 'react'`), which Babel resolves to work correctly in this environment.

## 🤝 Contributing

Contributions are welcome! If you have suggestions for improvements or find a bug, please feel free to:

1.  Fork the repository.
2.  Create a new branch (`git checkout -b feature/your-feature-name`).
3.  Make your changes.
4.  Commit your changes (`git commit -m 'Add some feature'`).
5.  Push to the branch (`git push origin feature/your-feature-name`).
6.  Open a Pull Request.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE.md](LICENSE.md) file for details.

---

**Powered by HSINI MOHAMED** | [GitHub](https://github.com/hsinidev) | [doodax.com](https://doodax.com)