# Random Joke

A React app that fetches a random joke from [JokeAPI](https://v2.jokeapi.dev) when you click a button.

**Live demo:** https://xfetchjoke-puce.vercel.app

## Features

- Shows one new joke for each click.
- The button shows "Fetching..." and can't be clicked again while a joke is loading.
- If a joke can't be loaded, the app shows an error message with a **Try again** link.
- Works on phones and can be used with only a keyboard.

## Built with

- React 18 (function component with hooks)
- Create React App
- Plain CSS

## Run it locally

You need [Node.js](https://nodejs.org) 18 or later.

```bash
git clone https://github.com/VishwasNigam02/xfetchjoke.git
cd xfetchjoke
npm install
npm start
```

The app opens at http://localhost:3000. To create a production build, run `npm run build`.

## How it works

All the logic is in `src/App.js`, and the styles are in `src/App.css`. The component keeps three pieces of state: the joke, whether a request is running, and the error message.

1. A click clears the old joke or error and disables the button.
2. The app requests `https://v2.jokeapi.dev/joke/Any?type=single`.
3. If the request works, the joke is shown. If it fails, or the response has no joke, the error message is shown and the details are logged to the console.
4. The button is enabled again.

The API picks from all its categories, so some jokes may be crude or offensive.
