<h1 align="center">WhatsApp UI Clone</h1>

<p align="center">
  A WhatsApp-style chat interface clone built with plain HTML and CSS.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
</p>

<p align="center">
  <a href="https://fmcoskun.github.io/Whatsapp-UI-Clone/"><strong>🔗 Live demo: fmcoskun.github.io/Whatsapp-UI-Clone</strong></a>
</p>

<p align="center">
  <img src="https://user-images.githubusercontent.com/107512348/210103485-d0b3a445-ac4e-4bfe-b166-6a4a02d58201.jpg" alt="WhatsApp UI Clone screenshot" width="320">
</p>

## Features

- Top app bar with the WhatsApp logo and camera, search and menu icons
- Tabs for **Chats**, **Status** and **Calls**, switched with a pure CSS radio-input technique
- Floating quick-action buttons for new message, camera and call
- Chat list with avatars, names, previews, timestamps and unread/seen indicators
- Status list with ring-style avatars
- Chat view with incoming and outgoing message bubbles
- Message input bar with emoji, attachment and voice-note controls
- Icons from [Ionicons](https://ionic.io/ionicons) (loaded from unpkg)
- Typography from [Open Sans](https://fonts.google.com/specimen/Open+Sans) (loaded from Google Fonts)

## Project Structure

```
.
├── index.html   # Markup: header, tabs, chat list, chat view, input bar
├── style.css    # All layout and visual styling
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

Then open `index.html` in any modern browser. An internet connection is needed on first load, because Ionicons and Open Sans are fetched from external CDNs.

## Notes

- This is a **static UI mockup**. It does not send or receive messages.
- It is designed to look like the mobile app, so a narrow browser window or the responsive mode of your dev tools gives the most accurate view.
- The only script is a small inline block at the bottom of `index.html` that toggles the chat view.
- Pushes to `main` deploy the site to GitHub Pages via `.github/workflows/pages.yml`.

## Contributing

Issues and pull requests are welcome.

## License

No license file is included yet. All rights are reserved by the author until one is added.

WhatsApp is a trademark of Meta Platforms, Inc. This project is an independent design exercise and is not affiliated with or endorsed by WhatsApp or Meta.
