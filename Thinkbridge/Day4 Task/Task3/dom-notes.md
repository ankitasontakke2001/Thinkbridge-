# DOM and Element

 DOM:
DOM = Document Object Model
It is a programming interface for HTML and XML documents
Represents the document as a tree structure (DOM Tree)
Each part of a web page (elements, attributes, text, comments) is a node
DOM is language-independent, but JavaScript is most commonly used to manipulate it
Enables dynamic web pages (interactive, real-time updates)

 DOM Structure:
DOM tree has different node types:
Document Node - Root of the DOM (document)
Element Node - HTML elements (div,h1, p)
Text Node - Text inside elements ("Hello World")
Attribute Node - Properties of elements (id, class, src, href)
Comment Node - HTML comments (<!-- comment -->)

DOM Tree:

Document
  html
       body
            h1 (id="title")
                 "Hello"
            p (class="info")
                "Welcome"

 DOM Manipulation with JavaScript

1. Accessing Elements
By ID - document.getElementById("title")
By Class - document.getElementsByClassName("info")
By Tag - document.getElementsByTagName("p")
By CSS Selector - document.querySelector(".info"), document.querySelectorAll("p")

2. Changing Content
element.innerText = "New text"
element.innerHTML = Bold using (bold-b tag)
element.textContent = "Exact text (ignores HTML)"

3.Changing Styles:
Inline -element.style.color = "blue"
Multiple -
Object.assign(element.style, {
  color: "red",
  fontSize: "20px"
});

Attributes:
Get- element.getAttribute("id")
Set -element.setAttribute("class", "highlight")
Remove - element.removeAttribute("class")

1. Creating & Removing Elements
let div = document.createElement("div");
div.innerText = "New Div";
document.body.appendChild(div);   // Add
document.body.removeChild(div);   // Remove

 DOM Events
 Events:
Events = actions or occurrences that happen in the browser (e.g., click, input, scroll)
JavaScript can listen to these events and respond with functions (called event handlers)

Event Listeners:
element.addEventListener("event", function) → Best way
Old way: element.onclick = function() { ... }

Event Types:
Mouse Events,click, dblclick, mouseover, mouseout, mousemove, contextmenu,Keyboard Events
keydown, keyup, keypress

Form Events:
input, change, focus, blur, submit, reset
Window Events
load, resize, scroll, unload, beforeunload
Clipboard Events
copy, cut, paste
Touch / Mobile Events
touchstart, touchmove, touchend

Event Object:
When an event occurs, the event object is passed automatically.
Example:
document.getElementById("btn").addEventListener("click", function(event) {
  console.log(event.type);  // "click"
  console.log(event.target); // element clicked
});

 Useful properties:
event.type - Type of event (click, keydown)
event.target -Element that triggered event
event.key - Key pressed (for keyboard events)
event.clientX, event.clientY -Mouse position

 Event Flow :
Two phases in event propagation:
Capturing Phase (top - bottom)
Bubbling Phase (bottom -top, default)
element.addEventListener("click", handler, true);  // Capture phase
element.addEventListener("click", handler, false); // Bubble phase (default)
Use event.stopPropagation() to stop bubbling.

Key points:
DOM = live representation of webpage structure
JavaScript can access, modify, add, remove elements dynamically
Events = user or browser actions (click, input, load, etc.)
Event listeners connect DOM elements with JS actions
Event Flow = capturing & bubbling phases
Together, DOM + Events make interactive and dynamic websites possible
