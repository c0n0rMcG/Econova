# Econova

A study site for Pearson Edexcel A Level Economics A (9EC0). Static HTML, CSS and JavaScript with no build step: open `index.html` through any web server.

## Switching on accounts and syncing

Until these steps are done the site works in guest mode: ratings and exam dates stay on the device.

1. Go to https://console.firebase.google.com, create a project (the free Spark plan is enough; Analytics is not needed).
2. Authentication > Get started > Sign-in method: enable **Email/Password**.
3. Firestore Database > Create database (production mode, a London or European location).
4. Firestore Database > Rules: replace everything with the contents of `firestore.rules`, then Publish. Without this, sync is refused.
5. Authentication > Settings > Authorised domains: add `econova.study` and `c0n0rmcg.github.io`.
6. Project settings > Your apps > add a Web app, and copy its `firebaseConfig` object into `js/firebase-config.js` as `window.ECON_FIREBASE={...};`.

The config values are public by design. Data is protected by `firestore.rules`, which lets each signed-in user read and write only their own record.

An independent study resource, not affiliated with or endorsed by Pearson. The past papers, mark schemes and question wording are Pearson's copyright.
