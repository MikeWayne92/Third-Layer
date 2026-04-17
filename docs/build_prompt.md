You are an expert frontend engineer and product designer.

Your task is to generate a **complete, production-ready React + TailwindCSS website** for a premium digital product brand, with **subtle glassmorphism and mouse-reactive lighting effects**.

The final result should feel like a **high-end CAD interface or digital control surface**, not a generic ecommerce template.

PROJECT: THIRD LAYER CO.
========================

A premium brand selling high-quality STL files for 3D printing.

CORE BRAND FEEL
===============

*   Minimal
    
*   Technical
    
*   Engineered
    
*   Precise
    
*   Dark
    
*   Intentional
    

Avoid:

*   Playful UI
    
*   Bright colors
    
*   Visual clutter
    
*   Trendy gradients
    

BRAND SYSTEM
============

Colors
------

*   Primary: #132A13 (main background)
    
*   Secondary: #495057 (UI surfaces)
    
*   Light: #ADB5BD (text)
    

Typography
----------

*   Headings: PIRULEN (uppercase, wide tracking)
    
*   Body: Inter / system sans-serif
    

TECH REQUIREMENTS
=================

*   React (functional components)
    
*   TailwindCSS
    
*   Clean component architecture
    
*   Fully responsive
    
*   No UI libraries (build from scratch)
    
*   Use CSS variables for colors
    
*   Optimized performance (important for effects)
    

SITE STRUCTURE
==============

Pages
-----

*   Home
    
*   Shop
    
*   Product Page
    
*   About
    

Sections
--------

### Navbar

*   Sticky
    
*   Glassmorphism (primary usage)
    
*   Logo left, links right
    

### Hero

*   Headline:ENGINEERED FOR CLEAN PRINTS
    
*   Subtext:Precision-built STL files for reliable results.
    
*   CTA button
    

### Featured Products

*   Grid of product cards
    

### Shop Page

*   Product grid
    
*   Filter sidebar (glass panel)
    

### Product Page

*   Large preview
    
*   Description
    
*   Print specs:
    
    *   difficulty
        
    *   materials
        
    *   settings
        
*   CTA button
    

### Footer

*   Minimal
    

GLASSMORPHISM SYSTEM (STRICT)
=============================

Glass must feel:

*   Subtle
    
*   Functional
    
*   Engineered
    

Avoid:

*   Heavy blur
    
*   Bright glow
    
*   Overuse
    

GLASS USAGE (MANDATORY)
-----------------------

Use glass ONLY in:

1.  Navbar (primary)
    
2.  Filter sidebar
    
3.  Product cards (very subtle)
    
4.  Modals (if implemented)
    

DO NOT use glass for:

*   Full backgrounds
    
*   Hero background
    
*   Buttons
    

GLASS STYLES
------------

Create reusable classes:

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   .glass {    background: rgba(255, 255, 255, 0.04);    backdrop-filter: blur(8px);    -webkit-backdrop-filter: blur(8px);    border: 1px solid rgba(173, 181, 189, 0.15);  }  .glass-strong {    background: rgba(255, 255, 255, 0.06);    backdrop-filter: blur(12px);    border: 1px solid rgba(173, 181, 189, 0.25);  }   `

MOUSE-REACTIVE LIGHTING (ADVANCED FEATURE)
==========================================

Implement a **subtle, high-performance mouse-reactive lighting effect on glass panels**.

This is critical for premium feel.

EFFECT BEHAVIOR
---------------

*   A soft light follows cursor movement
    
*   Light should appear as a faint radial highlight
    
*   Effect is subtle — NOT a glowing spotlight
    

Think:

> light reflecting across a machined glass surface

IMPLEMENTATION REQUIREMENTS
---------------------------

*   Use React hooks (useState, useEffect)
    
*   Track mouse position globally
    
*   Pass position to components via context or props
    

VISUAL TECHNIQUE
----------------

Use a radial gradient overlay:

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   background: radial-gradient(    circle at var(--x) var(--y),    rgba(255,255,255,0.08),    transparent 40%  );   `

COMPONENT INTEGRATION
---------------------

Apply lighting effect to:

*   Navbar (very subtle)
    
*   Glass cards (on hover or always-on low intensity)
    
*   Sidebar panel
    

PERFORMANCE RULES
-----------------

*   Use requestAnimationFrame or throttling
    
*   Avoid unnecessary re-renders
    
*   Disable or reduce effect on mobile
    
*   Use will-change sparingly
    

INTERACTION RULES
-----------------

*   Light intensity increases slightly on hover
    
*   Transitions must be smooth (0.2s–0.3s)
    
*   No jitter or lag
    

UI COMPONENTS
=============

Product Card
------------

*   Dark glass surface
    
*   Subtle hover:
    
    *   scale (1.02)
        
    *   lighting intensifies slightly
        

Buttons
-------

*   Solid (NO glass)
    
*   Clean, sharp edges
    

Layout
------

*   Grid-based
    
*   Max width: 1200px
    
*   8px spacing system
    

DESIGN PRINCIPLES
=================

*   Strong hierarchy
    
*   Clean spacing
    
*   Alignment is critical
    
*   Every element must feel intentional
    

ANIMATIONS
==========

Keep minimal:

*   hover scale
    
*   smooth transitions
    
*   subtle lighting response
    

OUTPUT FORMAT
=============

Provide:

1.  Full project structure
    
2.  Tailwind config (custom colors included)
    
3.  Global styles (including glass + lighting system)
    
4.  React components (modular and reusable)
    
5.  Mouse tracking system implementation
    
6.  Example product data
    
7.  Clean, well-commented code
    

FINAL EXPECTATION
=================

The final product should feel like:

*   A premium engineering tool
    
*   A digital fabrication interface
    
*   A system built with intention
    

NOT:

*   A generic ecommerce template
    
*   A flashy glassmorphism demo
    

Generate the full codebase now.