import React from 'react';
import { Go } from '../shared/nav.jsx';

export default function App() {
  return (
    <main>
      <section className="join-section" aria-labelledby="join-heading">
        <div className="container">
          <div className="join-row">
            <div className="heading-column">
              <div className="heading-wrap">
                <h2 id="join-heading">Start shipping with agent skills</h2>
              </div>
            </div>
            <div className="actions-column">
              <div className="actions">
                <Go className="button button-purple" to="view:explore">Browse skills</Go>
                <Go className="button button-black" to="view:studio">Open Studio</Go>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
