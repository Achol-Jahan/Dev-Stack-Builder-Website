# 🚀 Dev Stack – Developer Stack Builder

Dev Stack is a responsive web application that helps developers explore different technologies and build their ideal development stack. Users can browse technology cards, compare their details, and add their favorite technologies to a personalized stack.

## 🛠️ Technologies Used

- React.js
- TypeScript
- Vite
- Tailwind CSS v4
- DaisyUI
- React-Toastify
- JSON

## ✨ Features

1. **Explore Technologies:** Browse different technologies with their icons, descriptions, categories, difficulty levels, and ratings.
2. **Build Your Stack:** Add technologies to your personal stack, remove individual items, or clear the entire stack. Duplicate additions are prevented.
3. **Responsive Design & Notifications:** Enjoy a responsive interface across devices with React-Toastify notifications for stack actions.

## 📚 React Questions & Answers

### 1. What is JSX, and why is it used in React?

JSX stands for JavaScript XML. It allows us to write HTML-like code inside JavaScript. React uses JSX to describe how the user interface should look.

### 2. What is the difference between props and state?

Props are used to pass data from a parent component to a child component. State is data managed inside a component that can change over time and update the UI.

### 3. What does the useState hook do, and where did you use it in this project?

The `useState` hook allows us to store and update data in a React component. I used it in the Technologies component to manage the selected technologies in the user's stack.

### 4. What does the useEffect hook do, and why did you need it to load the JSON data?

The `useEffect` hook runs side effects in a React component, such as fetching data from an API. It can be used to load JSON data when a component first renders.

### 5. Why does every item in a .map() list need a unique key prop?

A unique key helps React identify which items have changed, been added, or removed. It helps React update the list efficiently.

### 6. What is conditional rendering? Show one place you used it.

Conditional rendering means displaying different UI elements depending on a condition. In my project, I used it to show an empty stack message when no technologies are selected.

### 7. How do you pass data from a parent component to a child component, and how does a child send something back to the parent?

A parent component passes data to a child using props. A child can communicate back to the parent by calling a function passed to it through props.

---

**Project:** Dev Stack – Developer Stack Builder

**Built with ❤️ using React and TypeScript.**