# ⚛️ React Live Name Display App

A simple React application that demonstrates **state management** with `useState`, **controlled components**, **event handling**, and **conditional rendering**.

---

## 🧠 Purpose

This project helps beginners learn how to:

- Capture user input dynamically
- Update and display state in real-time
- Use a controlled component
- Reset input fields using React state

---


User types in input
       │
       ▼
handleChange() called
       │
       ▼
setName(event.target.value)
       │
       ▼
React re-renders
       │
       ▼
<h3> displays: "Hello, {name}!" or placeholder
       │
       ▼
User clicks Reset
       │
       ▼
reset() called → setName("")
       │
       ▼
React re-renders → input cleared, heading shows placeholder
