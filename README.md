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
- Emoji picker, replies with a quote, emoji reactions and message deletion
- Full-screen status viewer with progress bars
- Messages are kept in your browser after a refresh, and **Reset chats** in the menu brings back the demo
- The phone's back button returns from a chat to the list
- Unread badges clear when a chat is opened
- Icons from [Ionicons](https://ionic.io/ionicons) (loaded from unpkg)

## Project Structure

```
.
├── index.html   # Page structure
├── style.css    # Layout and light/dark themes
├── script.js    # Demo chats, search, filters, theme, messaging and status viewer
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

- This is a **front-end demo**. Messages are stored only in your browser (`localStorage`) and nothing is sent to a server.
- The camera, call, attachment and floating buttons are visual only, and so are **My status** and the Communities and Calls entries.
- Pushes to `main` deploy the site to GitHub Pages via `.github/workflows/pages.yml`.

## Image Credits

The avatars come from Wikimedia Commons and were cropped and resized. Each one stays under its own license.

| File | Image | Author | License |
| --- | --- | --- | --- |
| `img1.jpg` | [Cat](https://commons.wikimedia.org/wiki/File:Cat_November_2010-1a.jpg) | Alvesgaspar | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) |
| `img2.jpg` | [Matterhorn](https://commons.wikimedia.org/wiki/File:Matterhorn_from_Domh%C3%BCtte_-_2.jpg) | chil / Camptocamp.org, Zacharie Grossen | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) |
| `img3.jpg` | [Star trails](https://commons.wikimedia.org/wiki/File:Night_Photography.jpg) | Robert Knapp | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) |
| `img4.jpg` | [Elon Musk](https://commons.wikimedia.org/wiki/File:Elon_Musk_Colorado_2022_%28cropped2%29.jpg) | U.S. Air Force / Trevor Cokley | Public domain |
| `img5.jpg` | [Mark Zuckerberg](https://commons.wikimedia.org/wiki/File:Mark_Zuckerberg_F8_2019_Keynote_%2832830578717%29_%28cropped%29.jpg) | Anthony Quintano | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) |
| `img6.jpg` | [Jeff Bezos](https://commons.wikimedia.org/wiki/File:Jeff_Bezos_at_Amazon_Spheres_Grand_Opening_in_Seattle_-_2018_%2839074799225%29_%28cropped%29.jpg) | Seattle City Council | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) |
| `img7.jpg` | [Colosseum](https://commons.wikimedia.org/wiki/File:Colosseo_2020.jpg) | FeaturedPics | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| `img8.jpg` | [Golden retriever](https://commons.wikimedia.org/wiki/File:Golden_Retriever_Dukedestiny01_drvd.jpg) | Janneke Vreugdenhil, Anka Friedrich | Public domain |
| `img9.jpg` | [José Mourinho](https://commons.wikimedia.org/wiki/File:Jos%C3%A9_Mourinho_20250206_%281%29.jpg) | Zafer | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0) |

The well-known names and faces are there as a joke. Their chats, statuses and calls are made up, and none of these people is affiliated with or endorses this project.

## Contributing

Issues and pull requests are welcome.

## License

The code is available under the [MIT License](LICENSE). The images are not covered by it: the avatars keep the licenses listed under [Image Credits](#image-credits), and `user.jpg` and `pattern.png` are not licensed for reuse.

WhatsApp is a trademark of Meta Platforms, Inc. This project is an independent design exercise and is not affiliated with or endorsed by WhatsApp or Meta.
