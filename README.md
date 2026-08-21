# 🏅 LA28 Olympic Games Countdown

A clean and responsive **LA28 Olympic Games Countdown Website** built using **HTML, CSS, and JavaScript**.

The website displays a real-time countdown to the opening day of the **Los Angeles 2028 Olympic Games**, showing the remaining days, hours, minutes, and seconds.

---

## ✨ Features

* ⏳ Real-time countdown timer
* 📅 Countdown to **14 July 2028**
* 🏅 LA28 Olympic Games themed design
* 🎨 Olympic-inspired colors and geometric elements
* 📱 Fully responsive design
* 🖥️ Works on desktop, tablet, and mobile devices
* ⚡ Built with pure HTML, CSS, and JavaScript
* 🔄 Countdown updates automatically every second
* 🎯 Clean and simple user interface

---

## 🖥️ Preview

The website includes:

**THE COUNTDOWN HAS BEGUN**

# LA28 Olympic Games

**United States of America**
**14 – 30 July 2028**

| Days | Hours | Minutes | Seconds |
| ---- | ----- | ------- | ------- |
| ⏳    | ⏳     | ⏳       | ⏳       |

**Target Date:** 14 July 2028

> ✨ Make every second count ✨

---

## 🛠️ Technologies Used

* **HTML5** — Website structure
* **CSS3** — Styling, responsive design, and animations
* **JavaScript** — Countdown timer functionality
* **Google Fonts** — Typography

---

## 📂 Project Structure

```text
LA28-Countdown/
│
├── index.html
├── main.js
├── style.css
└── README.md
```

### `index.html`

Contains the structure and content of the countdown website.

### `style.css`

Contains the complete visual design, responsive layout, colors, typography, and geometric elements.

### `main.js`

Contains the countdown logic and updates the remaining time every second.

---

## ⚙️ How It Works

The countdown uses JavaScript's `Date` object.

First, the target date is defined:

```javascript
const targetDate = new Date("2028-07-14T00:00:00");
```

The current date and time are then obtained:

```javascript
const date = new Date();
```

The remaining time is calculated by subtracting the current date from the target date:

```javascript
const difference = targetDate - date;
```

The difference is returned in **milliseconds**, which is then converted into days, hours, minutes, and seconds.

```javascript
const days = Math.floor(
    difference / (1000 * 60 * 60 * 24)
);

const hours = Math.floor(
    (difference / (1000 * 60 * 60)) % 24
);

const minutes = Math.floor(
    (difference / (1000 * 60)) % 60
);

const seconds = Math.floor(
    (difference / 1000) % 60
);
```

Finally, JavaScript updates the HTML elements:

```javascript
Days.innerText = days;
Hours.innerText = hours;
Min.innerText = minutes;
Sec.innerText = seconds;
```

The timer runs every second using:

```javascript
setInterval(Timer, 1000);
```

---

## 🚀 How to Run Locally

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Open the project

```bash
cd LA28-Countdown
```

### 3. Open `index.html`

You can open `index.html` directly in your browser.

Alternatively, if you are using VS Code, install the **Live Server** extension and select:

**Right Click → Open with Live Server**

---

## 🌐 Deployment

This project can be easily deployed using **GitHub Pages**.

### Steps

1. Push the project to GitHub.
2. Open the repository.
3. Go to **Settings**.
4. Select **Pages**.
5. Under **Build and deployment**, select:

   * Source: `Deploy from a branch`
   * Branch: `main`
   * Folder: `/ (root)`
6. Click **Save**.

GitHub will generate a live URL for your website.

---

## 📱 Responsive Design

The website is designed to work across:

* 💻 Desktop
* 💻 Laptop
* 📱 Mobile
* 📲 Tablet

The countdown layout automatically changes according to the screen size.

---

## 🎯 Learning Objectives

This project was created to practice fundamental front-end development concepts including:

* DOM manipulation
* `getElementById()`
* JavaScript `Date` object
* Date subtraction
* Millisecond conversion
* `Math.floor()`
* Functions
* `setInterval()`
* Updating HTML using `innerText`
* CSS Grid
* Responsive design
* CSS pseudo-elements
* CSS variables

---

## 🔮 Future Improvements

Possible future additions include:

* 🌎 Olympic event timezone support
* 🏟️ LA28 venues section
* 🥇 Sports and event schedule
* 🇺🇸 Interactive LA28 information
* 🌙 Dark/light mode
* 🎵 Optional background music
* 📊 Olympic event statistics
* 📱 Progressive Web App support

---

## 📸 Screenshots

Add screenshots of the project here after uploading them to the repository.

```text
screenshots/
└── preview.png
```

Example:

```markdown
![LA28 Countdown Preview](screenshots/preview.png)
```

---

## 👩‍💻 Author

**Kanchan Pundir**

Built as a front-end development practice project using HTML, CSS, and JavaScript.

---

## 📄 License

This project is created for **educational and portfolio purposes**.

---

⭐ If you like this project, consider giving the repository a star!
