# React Responsive Card with useEffect

A React application that demonstrates how to build a responsive card component using the `useEffect` hook. The card dynamically responds to browser window resizing, changing its layout and background color based on screen size.

## Features

- Tracks the browser window's width and height in real time
- Displays "Mobile View" or "Desktop View" based on a 768px breakpoint
- Changes background color and layout depending on screen size
- Uses `useEffect` to attach and clean up a `resize` event listener
- Prevents memory leaks by removing the event listener on unmount

## Technologies Used

- [React 18](https://react.dev/) (functional components, `useState`, `useEffect`)
- [Vite](https://vite.dev/) (development server and build tool)
- CSS3 (responsive styling with transitions)

## Installation

```bash
git clone https://github.com/yisakor-mirany/react-responsive-card-useeffect.git
cd react-responsive-card-useeffect
npm install
```

## Running the Project

```bash
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`) and resize the browser window to see the card respond.

## Build for Production

```bash
npm run build
npm run preview
```

## How It Works

The `ResponsiveCard` component uses:

- **`useState`** to store the current window width and height.
- **`useEffect`** with an empty dependency array (`[]`) to register a `resize` event listener once on mount. The effect returns a cleanup function that calls `removeEventListener` to prevent memory leaks when the component unmounts.
- A **768px breakpoint** to toggle between mobile and desktop styles, changing the card's gradient background, layout direction, and displayed label.
