import { createRoot } from 'react-dom/client';
import './base.css';
import Room from './room/Room';

document.body.dataset.room = 'hum';
createRoot(document.getElementById('root')!).render(
  <main className="side-quest" data-slug="hum">
    <h1 className="sr-only">Hum it: Hum a few bars. An orchestra works out the rest.</h1>
    <nav className="room-nav" aria-label="About this page"><a href="https://github.com/priyanshu-mishra">By Priyanshu Mishra</a><a href="https://github.com/priyanshu-mishra/hum-it">Code</a></nav>
    <Room />
  </main>,
);
