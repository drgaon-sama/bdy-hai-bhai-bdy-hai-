/**
 * CENTRAL BIRTHDAY CONFIGURATION FILE
 * -------------------------------------------------------------------------
 * Edit all personal messages, names, photo filenames, wheel surprises,
 * and audio filenames here.
 *
 * Tip: You can also open index.html?mode=creator in your browser to edit
 * visually, preview live, and download an updated copy of this file.
 */

window.BIRTHDAY_CONFIG = {
  // Recipient's Name (automatically replaces {NAME} placeholders)
  recipientName: "My Love",

  // Section 1: The Gift Box
  giftInstruction: "A little surprise is waiting for you...",
  welcomeTitle: "Happy Birthday, {NAME}!",
  welcomeMessage:
    "I put together a small journey of memories, wishes, and surprises just for you. Take your time and enjoy every moment.",

  // Section 2: Birthday Cake
  birthdayMessage: "Happy Birthday, {NAME}!",

  // Section 3: Spin the Surprise Wheel (Must contain exactly 5 items)
  wheelSurprises: [
    {
      label: "A Sweet Compliment",
      title: "A Sweet Compliment",
      description:
        "Your kindness, warmth, and effortless grace make every ordinary day feel extraordinary. Thank you for being exactly who you are."
    },
    {
      label: "A Special Memory",
      title: "A Special Memory",
      description:
        "I still smile every time I think about our late-night talks and the way time seems to disappear whenever we are together."
    },
    {
      label: "A Virtual Hug",
      title: "One Giant Virtual Hug",
      description:
        "Consider this a voucher for the longest, warmest hug the very next moment I see you—redeemable anytime, with unlimited refills."
    },
    {
      label: "A Secret Message",
      title: "A Little Secret",
      description:
        "No matter how busy life gets, you are always my favorite notification, my safe place, and my best adventure."
    },
    {
      label: "One More Surprise",
      title: "Birthday Dinner & Treat",
      description:
        "Your next birthday date is completely planned and on me—your favorite food, zero stress, and all the dessert you want."
    }
  ],

  // Section 4: Romantic Love Letter
  letterHeading: "My Dearest {NAME},",
  letterBody: [
    "Happy Birthday to the person who brings so much light, laughter, and warmth into my world. Today is a celebration of your heart, your spirit, and all the little things that make you so deeply special.",
    "Looking back on the moments we have shared, I feel endlessly grateful for every laugh, every quiet conversation, and every memory we have built side by side.",
    "As you step into this new chapter, my wish for you is simple: may you feel as cherished, supported, and loved every single day as you make me feel."
  ],
  letterSignoff: "Forever & always yours ♥",

  // Section 5: Photo Memories
  // Place image files inside: assets/images/photos/
  photos: [
    {
      filename: "photo-1.jpg",
      caption: "One of my favorite days with you"
    },
    {
      filename: "photo-2.jpg",
      caption: "That smile that brightens everything"
    },
    {
      filename: "photo-3.jpg",
      caption: "A moment I never want to forget"
    },
    {
      filename: "photo-4.jpg",
      caption: "Here is to many more adventures together"
    }
  ],

  // Section 6 & Background Audio
  // Place audio files inside: assets/audio/
  backgroundMusic: "background-music.mp3",
  voiceNote: "voice-note.mp3",

  // Section 7: Final Birthday Surprise
  finalHeadline: "HAPPY BIRTHDAY, {NAME}!",
  finalMessage:
    "May this year wrap you in happiness, fulfill your biggest dreams, and remind you every single day how deeply you are loved.",
  signature: "Made with love."
};
