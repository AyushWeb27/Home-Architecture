# Task: Use Logo.png in heading/brand section

## Steps

- [x] Copy `Logo.png` to `public/Logo.png` for Vite static serving
- [x] Edit `components/Navbar.tsx` — Replace `<Box className="logo" />` with `<img src="/Logo.png" alt="Home Architecture" className="logo" />` and remove unused `Box` import
- [x] Edit `app/routes/visualizer.$id.tsx` — Replace `<Box className="logo" />` with `<img src="/Logo.png" alt="Home Architecture" className="logo" />` and remove unused `Box` import
- [x] Edit `app/app.css` — Update `.logo` class: remove `text-black`, add `object-contain` (for both navbar and visualizer brand sections)

