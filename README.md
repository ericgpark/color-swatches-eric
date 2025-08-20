# Color Swatches

### Instructions

1. Install dependencies

   ```
   npm install
   ```

   or

   ```
   npm i
   ```

2. Run the local dev server
   ```
   npm run dev
   ```

### Design Chocies

I noticed that the screenshot in the instructions showed 45 colors, and the Color API requires one request to fetch each color, so I've implemented a node package called p-limit, which allowed me to enforce a max concurrency of 5 requests at a time. Since the calls are relatively simple and presumably don't require backend processing, I figured this would be a good balance between loading colors quickly and being mindful of rate limits.

Additionally a cache was implemented on the frontend state to keep track of colors that have already been fetched, to decrease the amount of unnecessary calls. If a user were to input previously entered saturation and lightness values, then the cache would be able to return those results without needing to call the API again. Lastly, I went with Typescript in order to catch type errors early on and ensure maintainability and readability.
