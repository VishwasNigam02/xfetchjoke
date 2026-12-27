# Random Joke

A React app that fetches a random joke from [JokeAPI](https://v2.jokeapi.dev) when you click a button.

## Features

- The button shows "Fetching..." and can't be clicked again while a joke is loading.
- If a joke can't be loaded, the app shows an error message with a **Try again** link.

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

All the logic is in `src/App.js`, which keeps three pieces of state: the joke, whether a request is running, and the error message. Each click clears the old joke or error, sends the request, and then shows either the new joke or the error.
