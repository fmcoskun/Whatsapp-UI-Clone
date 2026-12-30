<h1 align="center">WhatsApp UI Clone</h1>

<p align="center">
  A WhatsApp-style chat interface clone built with plain HTML, CSS and JavaScript, for phones and wide screens.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
</p>

<p align="center">
  <a href="https://fmcoskun.github.io/Whatsapp-UI-Clone/"><strong>🔗 Live demo: fmcoskun.github.io/Whatsapp-UI-Clone</strong></a>
</p>

<p align="center">
  <img src="docs/desktop.png" alt="Desktop layout with navigation, chat list and conversation side by side" width="800">
</p>

<p align="center">
  <img src="docs/phone-light.png" alt="Chat list on a phone, light theme" width="260">
  <img src="docs/phone-dark.png" alt="Group conversation on a phone, dark theme" width="260">
</p>

## Features

- Two layouts: list and conversation side by side on wide screens, one full-screen view at a time on phones
- Navigation for **Chats**, **Updates**, **Communities** and **Calls**, at the bottom on phones and on the left on wide screens
- Light and dark themes that follow the device setting, or your choice from the menu
- Search chats by name, and filter by **All**, **Unread** or **Groups**
- One-to-one and group conversations with date separators and read ticks
- Type and send messages: the chat list preview updates and the chat moves to the top
- Unread badges clear when a chat is opened
- Icons from [Ionicons](https://ionic.io/ionicons) (loaded from unpkg)

## Project Structure

```
.
├── index.html   # Page structure
├── style.css    # Layout and light/dark themes
├── script.js    # Demo chats, search, filters, theme and messaging
├── docs/        # README screenshots
├── pattern.png  # Chat background pattern
├── user.jpg     # Profile picture
└── img1.jpg – img9.jpg  # Avatar images used in the chat list
```

## Getting Started

There is no build step and no dependencies to install.

```bash
git clone https://github.com/fmcoskun/Whatsapp-UI-Clone.git
cd Whatsapp-UI-Clone
```

Then open `index.html` in any modern browser. An internet connection is needed on first load, because Ionicons is fetched from an external CDN.

## Notes

- This is a **front-end demo**. Messages stay in the page, nothing is sent to a server, and a refresh resets the chats.
- The camera, call, emoji, attachment and floating buttons are visual only, and so are the Updates, Communities and Calls entries.
- Pushes to `main` deploy the site to GitHub Pages via `.github/workflows/pages.yml`.

## Contributing

Issues and pull requests are welcome.

## License

No license file is included yet. All rights are reserved by the author until one is added.

WhatsApp is a trademark of Meta Platforms, Inc. This project is an independent design exercise and is not affiliated with or endorsed by WhatsApp or Meta.
