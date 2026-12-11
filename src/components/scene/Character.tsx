import { useEffect, useState } from 'react';

export interface CharacterProps {
  animationsPaused?: boolean;
}

/**
 * Layer 9: Original character "Nitya" sitting at the desk.
 * Separate groups (body, hair, head, eyes, arm) enable independent
 * breathing, randomized 4-6s blinking, and 12s (+ initial) waving.
 */
export function Character({ animationsPaused = false }: CharacterProps) {
  const [isBlinking, setIsBlinking] = useState(false);
  const [isWaving, setIsWaving] = useState(false);

  // Randomized blink every ~4-6 seconds
  useEffect(() => {
    if (animationsPaused) {
      return;
    }

    let blinkTimeoutId: number | undefined;
    let openTimeoutId: number | undefined;

    const scheduleBlink = () => {
      const delay = 4000 + Math.random() * 2000;
      blinkTimeoutId = window.setTimeout(() => {
        setIsBlinking(true);
        openTimeoutId = window.setTimeout(() => {
          setIsBlinking(false);
          scheduleBlink();
        }, 160);
      }, delay);
    };

    scheduleBlink();

    return () => {
      if (blinkTimeoutId !== undefined) window.clearTimeout(blinkTimeoutId);
      if (openTimeoutId !== undefined) window.clearTimeout(openTimeoutId);
      setIsBlinking(false);
    };
  }, [animationsPaused]);

  // Wave once right after page load, then every ~12 seconds
  useEffect(() => {
    if (animationsPaused) {
      return;
    }

    let resetWaveId: number | undefined;
    let intervalId: number | undefined;

    const triggerWave = () => {
      setIsWaving(true);
      if (resetWaveId !== undefined) window.clearTimeout(resetWaveId);
      resetWaveId = window.setTimeout(() => {
        setIsWaving(false);
      }, 1550);
    };

    const initialWaveId = window.setTimeout(() => {
      triggerWave();
      intervalId = window.setInterval(triggerWave, 12000);
    }, 500);

    return () => {
      window.clearTimeout(initialWaveId);
      if (resetWaveId !== undefined) window.clearTimeout(resetWaveId);
      if (intervalId !== undefined) window.clearInterval(intervalId);
      setIsWaving(false);
    };
  }, [animationsPaused]);

  return (
    <g id="layer-character" transform="translate(0 0)">
      {/* Wooden desk chair behind Nitya */}
      <g id="character-chair" filter="url(#soft-shadow)">
        <rect
          x="470"
          y="494"
          width="96"
          height="90"
          rx="14"
          fill="var(--color-wood)"
          stroke="var(--color-dark-wood)"
          strokeWidth="2.5"
        />
        <rect
          x="484"
          y="508"
          width="68"
          height="58"
          rx="10"
          fill="var(--color-paper)"
          opacity="0.72"
        />
        <rect
          x="466"
          y="632"
          width="112"
          height="18"
          rx="7"
          fill="var(--color-dark-wood)"
        />
        <rect x="478" y="648" width="12" height="162" rx="4" fill="var(--color-dark-wood)" />
        <rect x="556" y="648" width="12" height="162" rx="4" fill="var(--color-dark-wood)" />
      </g>

      {/* BODY GROUP: cream cardigan, sage skirt, legs & shoes (gentle breathing) */}
      <g id="character-body" data-part="body" className="anim-breathe">
        <path
          d="M500 668 L496 774 M538 668 L544 774"
          stroke="#F0C6AE"
          strokeWidth="14"
          strokeLinecap="round"
        />
        <ellipse cx="496" cy="780" rx="15" ry="8" fill="var(--color-dark-wood)" />
        <ellipse cx="546" cy="780" rx="15" ry="8" fill="var(--color-dark-wood)" />

        {/* Sage skirt */}
        <path
          d="M484 584 L558 584 L574 668 Q522 678 470 668 Z"
          fill="var(--color-sage)"
          stroke="var(--color-deep-sage)"
          strokeWidth="2"
        />
        <path
          d="M504 590 L496 664 M524 590 L522 666 M542 590 L548 664"
          stroke="var(--color-deep-sage)"
          strokeWidth="1.6"
          opacity="0.45"
        />

        {/* Cream cardigan torso */}
        <path
          d="M486 492 C486 480 554 480 556 492 L564 586 Q521 592 478 586 Z"
          fill="var(--color-cream)"
          stroke="var(--border-paper)"
          strokeWidth="2"
        />
        <polygon points="508,484 534,484 521,516" fill="var(--color-blush)" />
        <line
          x1="521"
          y1="516"
          x2="521"
          y2="584"
          stroke="var(--color-wood)"
          strokeWidth="1.5"
          opacity="0.45"
        />
        <circle cx="521" cy="532" r="2.6" fill="var(--color-wood)" />
        <circle cx="521" cy="552" r="2.6" fill="var(--color-wood)" />
        <circle cx="521" cy="572" r="2.6" fill="var(--color-wood)" />

        {/* Left resting arm */}
        <path
          d="M490 498 C472 522 472 558 494 574"
          fill="none"
          stroke="var(--color-cream)"
          strokeWidth="18"
          strokeLinecap="round"
        />
        <circle cx="497" cy="576" r="8" fill="#F0C6AE" />
      </g>

      {/* DREAMY OPEN FLOWING HAIR GROUP */}
      <g id="character-hair" data-part="hair" className="anim-head-breathe">
        {/* Soft flowing back & shoulder-cascading waves */}
        <path
          d="M479 442 C474 388, 568 388, 563 442 C570 468, 572 496, 562 522 C556 538, 560 554, 546 562 C536 550, 538 530, 534 510 L508 510 C504 532, 504 552, 492 564 C478 552, 478 526, 474 504 C470 480, 476 460, 479 442 Z"
          fill="#352B2B"
        />
        {/* Soft dreamy outer wave curls */}
        <path
          d="M478 468 C467 492, 470 520, 480 540 C486 550, 492 544, 494 530 C496 510, 490 488, 492 472 Z"
          fill="#3E3232"
        />
        <path
          d="M564 468 C573 490, 570 518, 560 536 C554 546, 548 540, 548 526 C546 508, 552 488, 550 472 Z"
          fill="#3E3232"
        />
        {/* Gentle hair sheen highlights */}
        <path
          d="M484 484 Q478 510 486 532 M558 484 Q564 508 555 528"
          fill="none"
          stroke="#574747"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.7"
        />
      </g>

      {/* HEAD GROUP: neck, face, gentle expression, front bangs */}
      <g id="character-head" data-part="head" className="anim-head-breathe">
        <rect x="513" y="468" width="16" height="20" rx="6" fill="#F0C6AE" />
        <circle cx="489" cy="446" r="6.5" fill="#EBB99E" />
        <circle cx="553" cy="446" r="6.5" fill="#EBB99E" />
        <ellipse cx="521" cy="444" rx="32" ry="32" fill="#F3CBB4" />
        <ellipse cx="503" cy="451" rx="6.5" ry="3.5" fill="var(--color-rose)" opacity="0.45" />
        <ellipse cx="539" cy="451" rx="6.5" ry="3.5" fill="var(--color-rose)" opacity="0.45" />
        <path
          d="M521 446 Q523 451 520 452"
          fill="none"
          stroke="#B98772"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M514 459 Q521 465 528 459"
          fill="none"
          stroke="#8D5B4C"
          strokeWidth="2.1"
          strokeLinecap="round"
        />

        {/* EYES GROUP */}
        <g
          id="character-eyes"
          data-part="eyes"
          className="nitya-eyes"
          data-blinking={isBlinking ? 'true' : 'false'}
        >
          <path
            d="M502 431 Q508 428 514 431 M528 431 Q534 428 540 431"
            fill="none"
            stroke="#352B2B"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="508" cy="441" r="3.8" fill="#2D2424" />
          <circle cx="534" cy="441" r="3.8" fill="#2D2424" />
          <circle cx="509.2" cy="439.6" r="1.3" fill="var(--color-cream)" />
          <circle cx="535.2" cy="439.6" r="1.3" fill="var(--color-cream)" />
        </g>

        {/* Full crown & dreamy curtain-bangs framing the face */}
        <path
          d="M484 446 C482 388, 560 388, 558 446 C552 429, 538 421, 521 424 C504 421, 490 429, 484 446 Z"
          fill="#352B2B"
        />
        {/* Soft face-framing tendrils */}
        <path
          d="M486 436 C480 456, 482 478, 491 495 C495 480, 493 460, 492 442 Z"
          fill="#352B2B"
        />
        <path
          d="M556 436 C562 456, 560 478, 551 495 C547 480, 549 460, 550 442 Z"
          fill="#352B2B"
        />
        {/* Sage fabric hairband + flower clip */}
        <path
          d="M487 424 Q521 404 555 424"
          fill="none"
          stroke="var(--color-sage)"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M494 420 Q521 406 548 420"
          fill="none"
          stroke="var(--color-cream)"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.45"
        />
        <g transform="translate(547 422)">
          <circle cx="-3" cy="0" r="2.8" fill="var(--color-blush)" />
          <circle cx="3" cy="0" r="2.8" fill="var(--color-blush)" />
          <circle cx="0" cy="-3" r="2.8" fill="var(--color-rose)" />
          <circle cx="0" cy="3" r="2.8" fill="var(--color-rose)" />
          <circle cx="0" cy="0" r="2" fill="var(--color-sun)" />
        </g>
      </g>

      {/* WAVING ARM GROUP */}
      <g
        id="character-arm"
        data-part="arm"
        className="nitya-arm"
        data-waving={isWaving ? 'true' : 'false'}
      >
        <path
          d="M552 504 C574 514 584 494 590 474"
          fill="none"
          stroke="var(--color-cream)"
          strokeWidth="18"
          strokeLinecap="round"
        />
        <path
          d="M552 504 C574 514 584 494 590 474"
          fill="none"
          stroke="var(--border-paper)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="591" cy="469" r="8" fill="#F3CBB4" />
      </g>
    </g>
  );
}
