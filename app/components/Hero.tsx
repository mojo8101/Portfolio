import Link from "next/link";
 
export default function Hero() {
  return (
<section className="hero" id="home">
<div className="hero-container">
 
        {/* LEFT SIDE - INTRODUCTION */}
<div className="hero-content">
 
          <div className="hero-label">
<span className="hero-line"></span>
            PORTFOLIO
</div>
 
          <h1>
            Building modern
<br />
            solutions with
<br />
            Next.js, AI, and
<br />
<span>real-world impact.</span>
</h1>
 
          <p>
            I design and develop high-performance web applications
            that solve real problems, with a focus on user experience,
            scalability, and modern technologies.
</p>
 
          <div className="hero-buttons">
 
            <Link href="#projects" className="btn-primary">
              View Projects <span>→</span>
</Link>
 
            <Link href="/about" className="btn-secondary">
              About Me
</Link>
 
          </div>
</div>
 
        {/* RIGHT SIDE - INTERACTIVE LAPTOP */}
<div
          className="hero-visual"
          tabIndex={0}
  aria-label="Laptop illustration with animated lighting"
>
 
          <div className="ambient-light"></div>
 
          {/* LAPTOP */}
<div className="laptop">
 
            <div className="laptop-frame">
 
              <div className="laptop-camera"></div>
 
              <div className="laptop-screen">
 
                {/* CODE EDITOR */}
<div className="code-editor">
 
                  <div className="editor-toolbar">
<span></span>
<span></span>
<span></span>
</div>
 
                  <div className="code-content">
 
                    <div>
<span className="code-purple">import</span>
                      {" React "}
<span className="code-purple">from</span>
<span className="code-green"> 'react';</span>
</div>
 
                    <br />
 
                    <div className="code-comment">
                      {"// Building the future"}
</div>
 
                    <div>
<span className="code-purple">export default </span>
<span className="code-blue">function</span>
</div>
 
                    <div>
<span className="code-gold">Portfolio</span>
                      {"() {"}
</div>
 
                    <div className="code-indent">
<span className="code-purple">return</span>
                      {" ("}
</div>
 
                    <div className="code-indent">
<span className="code-blue">
                        {"<main>"}
</span>
</div>
 
                    <div className="code-indent">
<span className="code-green">
                        {"  Innovation"}
</span>
</div>
 
                    <div className="code-indent">
<span className="code-blue">
                        {"</main>"}
</span>
</div>
 
                    <div>{"  );"}</div>
<div>{"}"}</div>
 
                  </div>
</div>
 
                {/* NEXT.JS SCREEN LOGO */}
<div className="screen-brand">
<div className="next-logo">
                    NEXT<span>.js</span>
</div>
 
                  <div className="version">v16</div>
<div className="screen-wave"></div>
</div>
 
              </div>
</div>
 
            <div className="laptop-base">
<div className="laptop-notch"></div>
</div>
 
            <div className="laptop-bottom"></div>
 
          </div>
 
          <div className="desk-shadow"></div>
 
        </div>
</div>
 
      {/* SCROLL INDICATOR */}
<div className="hero-scroll">
<span>SCROLL TO EXPLORE</span>
<div className="scroll-track">
<div className="scroll-dot"></div>
</div>
</div>
 
    </section>
  );
}
