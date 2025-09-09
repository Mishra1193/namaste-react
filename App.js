const parent = React.createElement(
  "div",
  { id: "parent" },
  React.createElement("div", { id: "child" }, [
    React.createElement("h1", {}, "I am h1 tag"),
    React.createElement("h2", {}, "I am h2 tag"),
  ]),
  React.createElement("div", { id: "child2" }, [
    React.createElement("h1", {}, "I am h1 tag"),
    React.createElement("h2", {}, "I am h2 tag"),
  ])
);

console.log(parent);
// React.CreateElement is used to create React Elements
const heading = React.createElement(
  "h1",
  { id: "title" },
  "Hello World from React"
);

// ReactDOM is used to render React Elements to the DOM
const root = ReactDOM.createRoot(document.getElementById("root"));

// Rendering the heading element to the DOM
root.render(parent);
