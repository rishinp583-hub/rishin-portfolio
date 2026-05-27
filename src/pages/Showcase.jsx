import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Camera, Film, Compass, Info, RotateCcw, Box, ArrowLeft, ArrowRight } from 'lucide-react';

// Import the user's actual uploaded images
import anagha from '../assets/anagha.jpg';
import manasa from '../assets/manasa.jpg';
import preWed from '../assets/pre wed.jpg';
import siyara from '../assets/siyara.jpg';
import bride from '../assets/bride.jpg';
import fasion from '../assets/fasion.jpg';
import valakapp from '../assets/valakapp.jpg';
import manasa2 from '../assets/manasa2.jpg';

const Showcase = () => {
  const galleryRef = useRef(null);
  const containerRef = useRef(null);
  const titleContainerRef = useRef(null);
  const cardRefs = useRef([]);
  const touchStartX = useRef(null);
  const physicsActiveRef = useRef(true);
  const galleryRotationRef = useRef(0);
  const starfieldCanvasRef = useRef(null);

  const [selectedIdx, setSelectedIdx] = useState(null);
  const [isPreviewActive, setIsPreviewActive] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);

  // Rishinraj's actual creative collection mapped onto the 20-slot circular grid
  const collection = [
    { title: 'Anagha Portrait Shoot', img: anagha, category: 'Photography', specs: 'Sony A7IV | 85mm f/1.4 GM', software: 'Lightroom CC', desc: 'Elegant portraiture highlighting soft natural contours and professional studio color styling.' },
    { title: 'Manasa Cinematic Frame', img: manasa, category: 'Photography', specs: 'Sony A7R V | 50mm f/1.2 GM', software: 'Photoshop CC', desc: 'Moody outdoor portraiture utilizing dramatic natural side lighting and high-contrast skin grading.' },
    { title: 'Pre-Wed Cinematic Film', img: preWed, category: 'Videography', specs: 'Sony FX3 Cinema | anamorphic 35mm', software: 'DaVinci Resolve Studio', desc: 'Teaser reel capturing warm aesthetics, cinematic speed ramps, and sweeping landscapes.' },
    { title: 'Siyara Outdoor Fashion', img: siyara, category: 'Photography', specs: 'Sony A7IV | 70-200mm f/2.8', software: 'Lightroom & Photoshop', desc: 'High-fashion editorial portraiture showcasing bright skin tones and soft focus background bokeh.' },
    
    { title: 'Bridal Elegance', img: bride, category: 'Photography', specs: 'Sony A7IV | 85mm f/1.4', software: 'Lightroom CC', desc: 'Classic bridal portraiture capturing intricate jewelry details and soft skin tones.' },
    { title: 'Fashion Editorial', img: fasion, category: 'Photography', specs: 'Sony A7R V | 50mm f/1.2', software: 'Photoshop CC', desc: 'Bold fashion framing featuring dynamic poses and studio lighting.' },
    { title: 'Valakappu Ceremony', img: valakapp, category: 'Videography', specs: 'Sony FX3 | 35mm GM', software: 'DaVinci Resolve', desc: 'Cinematic coverage of traditional ceremonies highlighting vibrant colors and emotions.' },
    { title: 'Manasa Studio Session', img: manasa2, category: 'Photography', specs: 'Sony A7IV | 85mm GM', software: 'Lightroom CC', desc: 'Creative studio lighting setup showcasing moody contrast and sharp details.' },
    
    { title: 'Anagha Editorial Portrait', img: anagha, category: 'Photography', specs: 'Sony A7IV | 50mm f/1.2', software: 'Lightroom CC', desc: 'Vogue-style portrait session focusing on clean studio backdrop lighting grids.' },
    { title: 'Manasa Evening Motion', img: manasa, category: 'Videography', specs: 'Sony A7SIII | 24-70mm GM', software: 'DaVinci Resolve', desc: 'Slow motion ambient film studying local outdoor spaces under dusk sky.' },
    { title: 'Pre-Wed Highlight Grade', img: preWed, category: 'Editing', specs: 'DaVinci Resolve Color Grade', software: 'DaVinci Resolve', desc: 'Advanced color grading spec highlighting rich green backdrops and warm skin tones.' },
    { title: 'Siyara Golden Gaze', img: siyara, category: 'Photography', specs: 'Sony A7IV | 85mm f/1.4', software: 'Photoshop CC', desc: 'Close-up dynamic gaze portrait focused on sharp contrast and eye reflection details.' },
    
    { title: 'Bridal Close-Up', img: bride, category: 'Photography', specs: 'Sony A7R V | 85mm f/1.4', software: 'Photoshop CC', desc: 'Intimate bridal portrait featuring sharp focus and rich colors.' },
    { title: 'High-Fashion Motion', img: fasion, category: 'Videography', specs: 'Sony FX3 | 50mm f/1.2', software: 'DaVinci Resolve', desc: 'Editorial video highlighting movement, textures, and premium styling.' },
    { title: 'Valakappu Highlights', img: valakapp, category: 'Editing', specs: 'CapCut Pro Transition', software: 'CapCut Pro Editor', desc: 'Event highlight reel utilizing smooth transitions and culturally rich color grades.' },
    { title: 'Manasa Cinematic Mood', img: manasa2, category: 'Photography', specs: 'Sony A7IV | 70-200mm', software: 'Lightroom CC', desc: 'Outdoor twilight portrait using subtle fill lighting for a dramatic look.' },
    
    { title: 'Anagha Evening Glow', img: anagha, category: 'Photography', specs: 'Sony A7IV | 50mm f/1.2', software: 'Lightroom CC', desc: 'Stunning sunset silhouette capture highlighting warm hair light outlines.' },
    { title: 'Manasa High-Key Studio', img: manasa, category: 'Photography', specs: 'Sony A7R V | 85mm GM', software: 'Photoshop CC', desc: 'Bright editorial studio portraits with extremely sharp textures and details.' },
    { title: 'Pre-Wed Motion FX', img: preWed, category: 'Editing', specs: 'DaVinci Fusion VFX', software: 'DaVinci Resolve Studio', desc: 'Special effects composting featuring floating particles and light leaks.' },
    { title: 'Siyara Soft Backlight', img: siyara, category: 'Photography', specs: 'Sony A7IV | 85mm f/1.4', software: 'Lightroom CC', desc: 'Cinematic warm portrait emphasizing soft morning backlight refractions.' }
  ];

  // Dynamic Viewport Configuration based on width (Mobile vs Laptop)
  const getResponsiveConfig = (width) => {
    if (width < 768) {
      // Mobile Config
      return {
        radius: 120,            
        cardWidth: 150,         
        cardHeight: 200,
        marginLeft: -75,
        marginTop: -100,
        baseCardScale: 0.2,     
        baseGalleryScale: 0.6,
        zoomGalleryScale: 5.0,
        zoomGalleryY: 570,
        sensitivity: 300,
        effectFalloff: 180,
        cardMoveAmount: 25,
      };
    } else if (width < 1200) {
      // Tablet Config
      return {
        radius: 190,
        cardWidth: 200,
        cardHeight: 266,
        marginLeft: -100,
        marginTop: -133,
        baseCardScale: 0.2,     
        baseGalleryScale: 0.8,
        zoomGalleryScale: 5.0,
        zoomGalleryY: 900,
        sensitivity: 400,
        effectFalloff: 220,
        cardMoveAmount: 40,
      };
    } else {
      // Laptop / Desktop Config
      return {
        radius: 275,            
        cardWidth: 225,         
        cardHeight: 300,
        marginLeft: -112.5,
        marginTop: -150,
        baseCardScale: 0.2,     
        baseGalleryScale: 1.0,
        zoomGalleryScale: 5.0,
        zoomGalleryY: 1300,
        sensitivity: 500,
        effectFalloff: 250,
        cardMoveAmount: 50,
      };
    }
  };

  const rConfig = getResponsiveConfig(windowWidth);

  const transformState = useRef([]);
  const parallaxState = useRef({
    targetX: 0, targetY: 0, targetZ: 0,
    currentX: 0, currentY: 0, currentZ: 0,
  });

  const activeProject = selectedIdx !== null ? collection[selectedIdx % 20] : null;

  // Initialize circular coordinates
  const initTransformState = () => {
    transformState.current = Array.from({ length: 20 }, (_, i) => {
      const angle = (i / 20) * Math.PI * 2;
      return {
        currentRotation: 0, targetRotation: 0,
        currentX: 0, targetX: 0,
        currentY: 0, targetY: 0,
        currentScale: rConfig.baseCardScale,
        targetScale: rConfig.baseCardScale,
        angle
      };
    });
  };

  // Run on mount and config shift
  useEffect(() => {
    if (isPreviewActive) return;

    initTransformState();
    window.scrollTo(0, 0); // Always scroll window to top for perfect absolute centering

    if (galleryRef.current) {
      gsap.set(galleryRef.current, {
        scale: rConfig.baseGalleryScale,
        x: 0,
        y: 0,
        rotation: 0,
      });
    }

    // Set initial sharp circular coordinates exclusively via GSAP to prevent React style clashes!
    cardRefs.current.forEach((card, index) => {
      if (!card) return;
      const angle = (index / 20) * Math.PI * 2;
      const x = rConfig.radius * Math.cos(angle);
      const y = rConfig.radius * Math.sin(angle);
      gsap.set(card, {
        x,
        y,
        scale: rConfig.baseCardScale,
        rotation: (angle * 180) / Math.PI + 90,
        transformPerspective: 800,
        transformOrigin: 'center center',
        rotationY: 0,
        rotationX: 0,
        rotationZ: 0,
        opacity: 1,
        pointerEvents: 'auto', // Enable standard click interaction
      });
    });
  }, [windowWidth, rConfig, isPreviewActive]);

  // physics update loops (Runs only when not in preview/transition)
  useEffect(() => {
    let animId;
    const updatePhysics = () => {
      if (physicsActiveRef.current && galleryRef.current && containerRef.current) {
        const ps = parallaxState.current;
        ps.currentX += (ps.targetX - ps.currentX) * 0.15;
        ps.currentY += (ps.targetY - ps.currentY) * 0.15;
        ps.currentZ += (ps.targetZ - ps.currentZ) * 0.15;

        gsap.set(containerRef.current, {
          rotateX: ps.currentX,
          rotateY: ps.currentY,
          rotation: ps.currentZ,
          transformOrigin: 'center center',
        });

        cardRefs.current.forEach((card, index) => {
          if (!card) return;
          const state = transformState.current[index];
          if (!state) return;

          state.currentRotation += (state.targetRotation - state.currentRotation) * 0.15;
          state.currentScale += (state.targetScale - state.currentScale) * 0.15;
          state.currentX += (state.targetX - state.currentX) * 0.15;
          state.currentY += (state.targetY - state.currentY) * 0.15;

          const angle = state.angle;
          const x = rConfig.radius * Math.cos(angle);
          const y = rConfig.radius * Math.sin(angle);

          gsap.set(card, {
            x: x + state.currentX,
            y: y + state.currentY,
            rotationY: state.currentRotation,
            scale: state.currentScale,
            rotation: (angle * 180) / Math.PI + 90,
            transformOrigin: 'center center',
            transformPerspective: 800,
          });
        });
      }
      animId = requestAnimationFrame(updatePhysics);
    };

    animId = requestAnimationFrame(updatePhysics);
    return () => cancelAnimationFrame(animId);
  }, [rConfig]);

  // Window Resize
  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);

      if (!isPreviewActive && galleryRef.current) {
        gsap.set(galleryRef.current, { scale: 1.0, x: 0, y: 0, rotation: 0 });
      }

      if (!isPreviewActive) {
        parallaxState.current = {
          targetX: 0, targetY: 0, targetZ: 0,
          currentX: 0, currentY: 0, currentZ: 0,
        };
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, [isPreviewActive]);

  // 3D Moving Stars Background with Mouse Parallax Drift
  useEffect(() => {
    const canvas = starfieldCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const numStars = 150;
    const stars = [];
    const maxDepth = 1000;
    const fov = 320;
    const starSpeed = 3.0;

    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;

    for (let i = 0; i < numStars; i++) {
      stars.push({
        x: (Math.random() - 0.5) * width * 3,
        y: (Math.random() - 0.5) * height * 3,
        z: Math.random() * maxDepth,
        color: Math.random() > 0.6 ? '#06b6d4' : (Math.random() > 0.5 ? '#a855f7' : '#ffffff'),
        size: Math.random() * 1.5 + 0.5
      });
    }

    const handleMouseMove = (e) => {
      const centerX = width / 2;
      const centerY = height / 2;
      targetMouseX = (e.clientX - centerX) * 0.4;
      targetMouseY = (e.clientY - centerY) * 0.4;
    };
    window.addEventListener('mousemove', handleMouseMove);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      currentMouseX += (targetMouseX - currentMouseX) * 0.08;
      currentMouseY += (targetMouseY - currentMouseY) * 0.08;

      const centerX = width / 2 + currentMouseX;
      const centerY = height / 2 + currentMouseY;

      stars.forEach(star => {
        star.z -= starSpeed;

        if (star.z <= 0) {
          star.z = maxDepth;
          star.x = (Math.random() - 0.5) * width * 3;
          star.y = (Math.random() - 0.5) * height * 3;
        }

        const px = (star.x / star.z) * fov + centerX;
        const py = (star.y / star.z) * fov + centerY;

        if (px < 0 || px > width || py < 0 || py > height) return;

        const radius = (1 - star.z / maxDepth) * star.size * 2.2;
        const opacity = (1 - star.z / maxDepth) * 0.8;

        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        ctx.fillStyle = star.color;
        ctx.globalAlpha = opacity;
        ctx.shadowBlur = radius * 2;
        ctx.shadowColor = star.color;
        ctx.fill();
        
        ctx.beginPath();
        const prevPx = (star.x / (star.z + starSpeed * 4)) * fov + centerX;
        const prevPy = (star.y / (star.z + starSpeed * 4)) * fov + centerY;
        ctx.moveTo(px, py);
        ctx.lineTo(prevPx, prevPy);
        ctx.strokeStyle = star.color;
        ctx.lineWidth = radius * 0.4;
        ctx.stroke();
      });

      ctx.shadowBlur = 0;
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  // Parallax cursor listener
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (isPreviewActive || isTransitioning || windowWidth < 1000) return;

      const centerX = windowWidth / 2;
      const centerY = window.innerHeight / 2;
      const percentX = (e.clientX - centerX) / centerX;
      const percentY = (e.clientY - centerY) / centerY;

      parallaxState.current.targetY = percentX * 15;
      parallaxState.current.targetX = -percentY * 15;
      parallaxState.current.targetZ = (percentX + percentY) * 5;

      cardRefs.current.forEach((card, index) => {
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const dx = e.clientX - (rect.left + rect.width / 2);
        const dy = e.clientY - (rect.top + rect.height / 2);
        const distance = Math.sqrt(dx * dx + dy * dy);

        const state = transformState.current[index];
        if (!state) return;

        if (distance < rConfig.sensitivity) {
          const flipFactor = Math.max(0, 1 - distance / rConfig.effectFalloff);
          const angle = state.angle;
          const moveAmount = rConfig.cardMoveAmount * flipFactor;

          state.targetRotation = 180 * flipFactor;
          state.targetScale = rConfig.baseCardScale + (rConfig.baseCardScale * 0.3) * flipFactor;
          state.targetX = moveAmount * Math.cos(angle);
          state.targetY = moveAmount * Math.sin(angle);
        } else {
          state.targetRotation = 0;
          state.targetScale = rConfig.baseCardScale;
          state.targetX = 0;
          state.targetY = 0;
        }
      });
    };

    const handleMouseOut = (e) => {
      if ((e.relatedTarget === null || e.relatedTarget.nodeName === 'HTML') && !isPreviewActive && !isTransitioning) {
        transformState.current.forEach(state => {
          state.targetRotation = 0; state.targetScale = rConfig.baseCardScale;
          state.targetX = 0; state.currentX = 0;
          state.targetY = 0; state.currentY = 0;
        });
        parallaxState.current.targetX = 0;
        parallaxState.current.targetY = 0;
        parallaxState.current.targetZ = 0;
      }
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseout', handleMouseOut);
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseout', handleMouseOut);
    };
  }, [isPreviewActive, isTransitioning, windowWidth, rConfig]);

  // Zoom on card click
  const togglePreview = (index, e) => {
    if (isTransitioning) return;
    if (e) e.stopPropagation();

    if (isPreviewActive) {
      // If we are already in preview active mode
      if (selectedIdx === index) {
        // Clicking the active card closes the preview
        resetGallery();
      } else {
        // Clicking a background card navigates to it!
        navigateToCard(index);
      }
      return;
    }

    // Turn off physics loop instantly and synchronously to prevent layout shifts
    physicsActiveRef.current = false;

    // Focus window immediately to receive keydown events cleanly
    window.focus();

    setIsPreviewActive(true);
    setIsTransitioning(true);
    setSelectedIdx(index);

    // Reset card temporary hover offsets instantly
    transformState.current.forEach(st => {
      st.currentRotation = st.targetRotation = 0;
      st.currentScale = rConfig.baseCardScale;
      st.currentX = st.targetX = st.currentY = st.targetY = 0;
    });

    // Reset parent container with a slight Y translation to leave space for specs HUD
    gsap.to(containerRef.current, {
      y: -15, // Elevate slightly for perfect HUD space
      rotateX: 0, rotateY: 0, rotation: 0,
      duration: 1.0,
      ease: 'power3.out',
    });

    // Calculate shortest path rotation in [-180, 180] space
    const targetAngleDegrees = 270 - (transformState.current[index].angle * 180 / Math.PI);
    let diff = targetAngleDegrees % 360;
    if (diff < -180) diff += 360;
    if (diff > 180) diff -= 360;
    
    // Replicate the original repo's majestic +360 rotation to spin the wheel fully clockwise
    const newRotation = diff + 360;
    galleryRotationRef.current = newRotation;

    // Zoom and rotate parent gallery around central screen axis using giant wheel coordinates
    gsap.to(galleryRef.current, {
      scale: rConfig.zoomGalleryScale,
      y: rConfig.zoomGalleryY,
      x: 0,
      rotation: newRotation,
      transformOrigin: 'center center', // Ensure central axis rotation
      duration: 2.0, // Majestic slower duration matching original repo
      ease: 'power4.inOut',
      onComplete: () => setIsTransitioning(false),
    });

    // Identify side slideshow indices
    const prevIdx = (index - 1 + collection.length) % collection.length;
    const nextIdx = (index + 1) % collection.length;

    // Animate cards: all stay on their natural circular orbits. Active card opaque, adjacent ones faded, others hidden.
    cardRefs.current.forEach((card, i) => {
      if (!card) return;
      const isClicked = i === index;
      const angle = transformState.current[i].angle;
      const x = rConfig.radius * Math.cos(angle);
      const y = rConfig.radius * Math.sin(angle);
      const rotation = (angle * 180) / Math.PI + 90;
      
      if (isClicked) {
        gsap.to(card, {
          x,
          y,
          rotationY: 0,
          rotation, // Keep natural circular angle (rolling wheel concept!)
          scale: rConfig.baseCardScale, // Remains baseCardScale (which scales up to global size 1.0 due to gallery scale 5.0)
          opacity: 1,
          pointerEvents: 'auto',
          duration: 1.25,
          ease: 'power4.out',
        });
      } else if (i === prevIdx) {
        gsap.to(card, {
          x,
          y,
          rotationY: 0,
          rotation, // Keep natural circular angle
          scale: rConfig.baseCardScale * 0.7, // Side cards slightly smaller
          opacity: 0.35, // Faded preview
          pointerEvents: 'auto',
          duration: 1.25,
          ease: 'power4.out',
        });
      } else if (i === nextIdx) {
        gsap.to(card, {
          x,
          y,
          rotationY: 0,
          rotation, // Keep natural circular angle
          scale: rConfig.baseCardScale * 0.7, // Side cards slightly smaller
          opacity: 0.35, // Faded preview
          pointerEvents: 'auto',
          duration: 1.25,
          ease: 'power4.out',
        });
      } else {
        gsap.to(card, {
          x,
          y,
          rotationY: 0,
          rotation,
          scale: rConfig.baseCardScale * 0.7,
          opacity: 0, // Hidden inactive cards
          pointerEvents: 'none',
          duration: 1.25,
          ease: 'power4.out',
        });
      }
    });

    setTimeout(() => {
      const words = titleContainerRef.current?.querySelectorAll('.word');
      if (words && words.length > 0) {
        gsap.set(words, { y: '125%' });
        gsap.to(words, {
          y: '0%',
          duration: 0.6,
          stagger: 0.05,
          ease: 'power3.out',
        });
      }
    }, 50);
  };

  // Keyboard Slideshow Navigation
  const navigateToCard = (newIndex) => {
    if (isTransitioning) return;
    setIsTransitioning(true);

    const oldIndex = selectedIdx;
    setSelectedIdx(newIndex);

    // Calculate shortest path rotation for the new selected card
    const targetAngleDegrees = 270 - (transformState.current[newIndex].angle * 180 / Math.PI);
    let target = targetAngleDegrees % 360;
    if (target < 0) target += 360;
    let current = galleryRotationRef.current % 360;
    if (current < 0) current += 360;
    let diff = (target - current) % 360;
    if (diff < -180) diff += 360;
    if (diff > 180) diff -= 360;
    const newRotation = galleryRotationRef.current + diff;
    galleryRotationRef.current = newRotation;

    // Spin the gallery smoothly around the screen center axis
    gsap.to(galleryRef.current, {
      scale: rConfig.zoomGalleryScale,
      y: rConfig.zoomGalleryY,
      x: 0,
      rotation: newRotation,
      transformOrigin: 'center center', // Ensure central axis rotation
      duration: 1.25,
      ease: 'power4.inOut',
      onComplete: () => setIsTransitioning(false),
    });

    // Identify side slideshow indices for the new active card
    const prevIdx = (newIndex - 1 + collection.length) % collection.length;
    const nextIdx = (newIndex + 1) % collection.length;

    // Slide transition: Active card to center (0, 0), side cards to left/right, all others to orbits (hidden)
    cardRefs.current.forEach((card, i) => {
      if (!card) return;
      const isNewActive = i === newIndex;
      const angle = transformState.current[i].angle;
      const x = rConfig.radius * Math.cos(angle);
      const y = rConfig.radius * Math.sin(angle);
      const rotation = (angle * 180) / Math.PI + 90;

      if (isNewActive) {
        gsap.to(card, {
          x,
          y,
          rotationY: 0,
          rotation, // Keep tangential
          scale: rConfig.baseCardScale,
          opacity: 1,
          pointerEvents: 'auto',
          duration: 1.25,
          ease: 'power4.out',
        });
      } else if (i === prevIdx) {
        gsap.to(card, {
          x,
          y,
          rotationY: 0,
          rotation, // Keep tangential
          scale: rConfig.baseCardScale * 0.7,
          opacity: 0.35,
          pointerEvents: 'auto',
          duration: 1.25,
          ease: 'power4.out',
        });
      } else if (i === nextIdx) {
        gsap.to(card, {
          x,
          y,
          rotationY: 0,
          rotation, // Keep tangential
          scale: rConfig.baseCardScale * 0.7,
          opacity: 0.35,
          pointerEvents: 'auto',
          duration: 1.25,
          ease: 'power4.out',
        });
      } else {
        gsap.to(card, {
          x,
          y,
          rotationY: 0,
          rotation,
          scale: rConfig.baseCardScale * 0.7,
          opacity: 0,
          pointerEvents: 'none',
          duration: 1.25,
          ease: 'power4.out',
        });
      }
    });

    // Stagger split text animations for the new active title
    setTimeout(() => {
      const words = titleContainerRef.current?.querySelectorAll('.word');
      if (words && words.length > 0) {
        gsap.set(words, { y: '125%' });
        gsap.to(words, {
          y: '0%',
          duration: 0.5,
          stagger: 0.04,
          ease: 'power3.out',
        });
      }
    }, 50);
  };

  // Touch Swiping for mobile navigation
  const handleTouchStart = (e) => {
    if (!isPreviewActive || isTransitioning) return;
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (!isPreviewActive || isTransitioning || touchStartX.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diffX = touchStartX.current - touchEndX;

    // 50px threshold for swipe detection
    if (Math.abs(diffX) > 50) {
      if (diffX > 0) {
        // Swiped Left -> Navigate to next card
        const nextIdx = (selectedIdx + 1) % collection.length;
        navigateToCard(nextIdx);
      } else {
        // Swiped Right -> Navigate to previous card
        const prevIdx = (selectedIdx - 1 + collection.length) % collection.length;
        navigateToCard(prevIdx);
      }
    }
    touchStartX.current = null;
  };

  // Zoom Out
  const resetGallery = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);

    const words = titleContainerRef.current?.querySelectorAll('.word');
    if (words && words.length > 0) {
      gsap.to(words, {
        y: '-125%',
        duration: 0.5,
        stagger: 0.03,
        ease: 'power3.in',
      });
    }

    // Explicitly reset card states in the state array
    transformState.current.forEach(state => {
      state.targetRotation = 0;
      state.currentRotation = 0;
      state.targetScale = rConfig.baseCardScale;
      state.currentScale = rConfig.baseCardScale;
      state.targetX = 0;
      state.currentX = 0;
      state.targetY = 0;
      state.currentY = 0;
    });

    // Animate all cards smoothly back to circular orbits and return to outward tangential angles
    cardRefs.current.forEach((card, i) => {
      if (!card) return;
      const cardAngle = transformState.current[i].angle;
      gsap.to(card, {
        x: rConfig.radius * Math.cos(cardAngle),
        y: rConfig.radius * Math.sin(cardAngle),
        rotationY: 0,
        rotation: (cardAngle * 180) / Math.PI + 90, // Return to tangential angle
        scale: rConfig.baseCardScale,
        opacity: 1,
        pointerEvents: 'auto', // Re-enable click interaction for all cards
        duration: 1.5,
        ease: 'power4.inOut',
      });
    });

    // Reset parent container back to 0
    gsap.to(containerRef.current, {
      y: 0,
      duration: 1.5,
      ease: 'power4.inOut',
    });

    // Reset parent gallery back
    gsap.to(galleryRef.current, {
      scale: rConfig.baseGalleryScale,
      y: 0,
      x: 0,
      rotation: 0,
      transformOrigin: 'center center', // Ensure central axis rotation
      duration: 1.5,
      ease: 'power4.inOut',
      onComplete: () => {
        setIsPreviewActive(false);
        setIsTransitioning(false);
        setSelectedIdx(null);
        galleryRotationRef.current = 0; // Reset cumulative rotation to 0
        parallaxState.current = {
          targetX: 0, targetY: 0, targetZ: 0,
          currentX: 0, currentY: 0, currentZ: 0,
        };
        physicsActiveRef.current = true; // Reactivate physics loop on complete!
      },
    });
  };

  // Keyboard navigation & escapes
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isPreviewActive) return;

      // Prevent page scrolling on navigation keys
      if (['ArrowLeft', 'ArrowRight', 'Escape'].includes(e.key)) {
        e.preventDefault();
      }

      if (e.key === 'Escape' && !isTransitioning) {
        resetGallery();
      } else if (e.key === 'ArrowRight' && !isTransitioning && selectedIdx !== null) {
        const nextIdx = (selectedIdx + 1) % collection.length;
        navigateToCard(nextIdx);
      } else if (e.key === 'ArrowLeft' && !isTransitioning && selectedIdx !== null) {
        const prevIdx = (selectedIdx - 1 + collection.length) % collection.length;
        navigateToCard(prevIdx);
      }
    };
    window.addEventListener('keydown', handleKeyDown, { passive: false });
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPreviewActive, isTransitioning, selectedIdx, rConfig]);

  return (
    <div 
      onClick={() => { if (isPreviewActive && !isTransitioning) resetGallery(); }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-full h-[85vh] md:h-[90vh] overflow-hidden flex flex-col items-center justify-center cursor-default bg-obsidian-950"
    >
      {/* Background cyber mesh */}
      <div className="absolute inset-0 cyber-grid opacity-15 pointer-events-none z-0" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-obsidian-950 z-0 pointer-events-none" />
      
      {/* 3D Moving Starfield Canvas */}
      <canvas 
        ref={starfieldCanvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-30"
      />

      {/* Cyber Header Indicators */}
      <div className="absolute top-8 left-6 md:left-12 right-6 md:right-12 z-20 flex justify-between items-center pointer-events-none select-none">
        <div className="flex items-center space-x-2 font-mono text-[9px] uppercase tracking-widest text-slate-500 font-bold">
          <Box className="w-3.5 h-3.5 text-cyber-cyan animate-pulse" />
          <span>Holographic Stage Active</span>
        </div>
        <div className="flex items-center space-x-2 font-mono text-[9px] uppercase tracking-widest text-slate-500 font-bold">
          <span className="hidden sm:inline">COMMS: SECURE</span>
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
        </div>
      </div>

      {/* Main 3D Stage */}
      <div className="relative w-full h-full flex justify-center items-center select-none z-10">
        
        {/* Parallax Container */}
        <div 
          ref={containerRef}
          className="relative w-full h-full flex justify-center items-center"
          style={{ transformStyle: 'preserve-3d', perspective: '2000px' }}
        >
          {/* Circular Gallery */}
          <div 
            ref={galleryRef}
            className="relative w-[580px] h-[580px] flex justify-center items-center origin-center"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {collection.map((item, idx) => {
              const isSelected = selectedIdx === idx;

              return (
                <div
                  key={idx}
                  ref={el => cardRefs.current[idx] = el}
                  onClick={(e) => togglePreview(idx, e)}
                  style={{
                    position: 'absolute',
                    left: '50%',
                    top: '50%',
                    width: `${rConfig.cardWidth}px`,
                    height: `${rConfig.cardHeight}px`,
                    marginLeft: `${rConfig.marginLeft}px`,
                    marginTop: `${rConfig.marginTop}px`,
                    transformOrigin: 'center center',
                    transformStyle: 'preserve-3d',
                    backfaceVisibility: 'visible',
                    // Note: No inline transform rule here to eliminate React vs GSAP styling clashes completely!
                  }}
                  className={`rounded-xl overflow-hidden border border-white/10 shadow-lg cursor-pointer transition-colors duration-300 ${
                    isSelected ? 'ring-2 ring-cyan-400 shadow-cyan-500/30 font-bold' : 'hover:border-cyber-cyan/40'
                  }`}
                >
                  <div className="absolute inset-0 bg-cyan-500/10 z-10 pointer-events-none opacity-0 hover:opacity-100 transition-opacity duration-300" />
                  <img 
                    src={item.img} 
                    alt={item.title} 
                    className="w-full h-full object-cover select-none pointer-events-none"
                    style={{ imageRendering: 'auto' }}
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* Custom Title SplitText Container */}
        <div className="absolute bottom-[24%] left-1/2 -translate-x-1/2 w-full h-[50px] overflow-hidden pointer-events-none text-center select-none z-20">
          <div ref={titleContainerRef} className="relative w-full h-full flex items-center justify-center">
            {activeProject && (
              <p className="font-display font-extrabold text-lg sm:text-2xl lg:text-3xl text-white uppercase tracking-widest drop-shadow-[0_0_8px_rgba(255,255,255,0.4)] flex justify-center flex-wrap">
                {activeProject.title.split(' ').map((word, wIdx) => (
                  <span key={wIdx} className="relative inline-block overflow-hidden mr-[0.25em] h-[1.3em]">
                    <span className="word inline-block translate-y-[125%] will-change-transform">
                      {word}
                    </span>
                  </span>
                ))}
              </p>
            )}
          </div>
        </div>

        {/* Floating Slide Navigation Indicator HUD Icons (Shows only when zoomed in) */}
        {isPreviewActive && (
          <div className="absolute top-[48%] left-4 right-4 pointer-events-none z-20 hidden sm:flex justify-between select-none">
            <button 
              disabled={isTransitioning}
              onClick={(e) => { e.stopPropagation(); const prev = (selectedIdx - 1 + collection.length) % collection.length; navigateToCard(prev); }}
              className={`p-3 rounded-full glass-panel border border-white/10 text-slate-400 hover:text-white hover:border-cyan-500/30 transition-all duration-300 pointer-events-auto cursor-pointer ${
                isTransitioning ? 'opacity-30 cursor-wait' : ''
              }`}
            >
              <ArrowLeft className="w-5 h-5 text-cyber-cyan" />
            </button>
            <button 
              disabled={isTransitioning}
              onClick={(e) => { e.stopPropagation(); const next = (selectedIdx + 1) % collection.length; navigateToCard(next); }}
              className={`p-3 rounded-full glass-panel border border-white/10 text-slate-400 hover:text-white hover:border-cyan-500/30 transition-all duration-300 pointer-events-auto cursor-pointer ${
                isTransitioning ? 'opacity-30 cursor-wait' : ''
              }`}
            >
              <ArrowRight className="w-5 h-5 text-cyber-cyan" />
            </button>
          </div>
        )}

        {/* Interactive Sci-Fi Specs HUD Box */}
        {activeProject && (
          <div 
            onClick={(e) => e.stopPropagation()} 
            className="absolute bottom-4 md:bottom-10 left-1/2 -translate-x-1/2 w-[90%] sm:w-[85%] max-w-lg z-30 transition-all duration-500"
          >
            <div className="glass-panel-glow-cyan border border-cyan-500/20 p-4 md:p-5 rounded-2xl relative shadow-2xl overflow-hidden animate-[fadeIn_0.5s_ease-out]">
              <div className="absolute inset-0 scanner-line opacity-10 pointer-events-none" />

              <div className="flex flex-col space-y-3">
                <div className="flex justify-between items-center">
                  <span className="font-mono text-[8px] md:text-[9px] uppercase tracking-widest text-cyan-400 font-bold bg-cyan-950/40 border border-cyan-500/20 px-2.5 py-0.5 rounded-full">
                    {activeProject.category}
                  </span>
                  <div className="flex items-center space-x-3">
                    <span className="hidden sm:inline font-mono text-[8px] text-slate-500 uppercase tracking-widest font-bold">Use Arrow Keys ➔</span>
                    <button 
                      onClick={resetGallery}
                      className="flex items-center space-x-1 text-slate-400 hover:text-white transition-colors duration-300 font-mono text-[8px] md:text-[9px] uppercase font-bold cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3 text-cyber-purple" />
                      <span>Zoom Out</span>
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <h3 className="font-display font-extrabold text-sm md:text-base text-white tracking-wide uppercase">
                    {activeProject.title}
                  </h3>
                  <p className="text-slate-400 text-[10px] md:text-xs leading-relaxed font-light font-sans">
                    {activeProject.desc}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 border-t border-white/5 pt-3 mt-1 font-mono text-[8px] md:text-[9px] leading-relaxed text-slate-500">
                  <div className="flex items-center space-x-1.5">
                    <Camera className="w-3.5 h-3.5 text-cyber-cyan" />
                    <div className="flex flex-col">
                      <span className="text-[6px] md:text-[7px] text-slate-600 uppercase tracking-widest">Gear Setup</span>
                      <span className="text-slate-300 truncate max-w-[130px] md:max-w-[150px]">{activeProject.specs}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <Info className="w-3.5 h-3.5 text-cyber-purple" />
                    <div className="flex flex-col">
                      <span className="text-[6px] md:text-[7px] text-slate-600 uppercase tracking-widest">Post Processing</span>
                      <span className="text-cyber-cyan-light truncate max-w-[130px] md:max-w-[150px]">{activeProject.software}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default Showcase;
