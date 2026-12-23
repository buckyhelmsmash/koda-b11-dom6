# Password Visibility Toggle

A minimal, dependency-free password visibility toggle built with plain HTML, CSS, and JavaScript. Click the eye icon to reveal or hide the password.

![Demo](snapshot.gif)

## Overview

This project demonstrates how to handle **DOM events** to build an interactive UI component. Everything runs in the browser with no frameworks, build step, or dependencies.

The whole interaction is driven by a single `click` event listener that inspects and mutates the DOM in response:

```js
toggle.addEventListener("click", (e) => {
  const isHidden = input.type === "password";
  input.type = isHidden ? "text" : "password";

  const icon = e.currentTarget.querySelector("img");
  icon.src = isHidden ? "eye.svg" : "eye-off.svg";
});
```

## DOM Event Concepts Used

| Concept                                         | Where it's used                                                                           |
| ----------------------------------------------- | ----------------------------------------------------------------------------------------- |
| `addEventListener`                              | Registers a `click` handler on the toggle button                                          |
| Event object (`e`)                              | Passed to the handler when the button is clicked                                          |
| `e.currentTarget`                               | References the button the listener is attached to, used to scope the `querySelector` call |
| DOM queries (`getElementById`, `querySelector`) | Locates the input, button, and icon elements                                              |
| DOM mutation                                    | Swaps `input.type` and `img.src` to reflect the new state                                 |

### `event.target` vs `event.currentTarget`

Both are properties of the event object, but they answer different questions:

- **`event.currentTarget`** is the element the listener is attached to. It stays the same for the duration of the handler.
- **`event.target`** is the element that actually triggered the event. It can be a descendant of `currentTarget`.

In this project the listener is on the button, but the button contains an image. If the user clicks directly on the icon, `event.target` is the `<img>` element, while `event.currentTarget` is still the `<button>`.

```
<button id="toggle-password">      <- event.currentTarget
  <img src="eye-off.svg" />       <- event.target (when the icon is clicked)
</button>
```

The handler uses `e.currentTarget.querySelector("img")` instead of relying on `e.target`. This is safer because `event.target` could be either the `<img>` or the `<button>` depending on where the click landed, so calling `.src` on it directly would fail when the click lands on the button's padding. Going through `currentTarget` always gives a consistent starting point to search from.

> [!NOTE]
> `event.currentTarget` is only available while the handler is running. If you store a reference to it and use it later (for example inside a `setTimeout`), it will be `null`.

## How It Works

1. The user clicks the toggle button, firing a `click` event.
2. The handler checks the current `input.type` to determine whether the password is hidden.
3. The input type is flipped between `password` and `text`.
4. The icon is swapped between `eye.svg` and `eye-off.svg` to match the new state.
