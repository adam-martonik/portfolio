import React from 'react';
import Header from './components/Header';
import Intro from './sections/Intro';
import Projects from './sections/Projects';
import Contact from './sections/Contact';
import Footer from './components/Footer';

function App() {
    return (
        <div className="mx-auto max-w-5xl px-6 sm:px-10">
            <Header />
            <main>
                <Intro />
                <Projects />
                <Contact />
            </main>
            <Footer />
        </div>
    );
}

export default App;
