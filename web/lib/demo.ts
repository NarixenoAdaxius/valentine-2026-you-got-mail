import type { Experience } from "@/types/experience";

/**
 * Built-in demo experience that works without a database.
 * Matches the screenshots: Filipino valentine "You Got Mail" style.
 */
export function getDemoExperience(): Experience {
  return {
    _id: "demo",
    slug: "demo",
    title: "You Got Mail",
    theme: {
      background: "pink-grid",
      paperStyle: "lined",
      accentColor: "#e91e8c",
      fontFamily: "serif",
    },
    assets: {
      envelope: "/presets/stickers/you-got-mail.png",
      stickers: [],
    },
    steps: [
      // ─── Screen A: Cover ───
      {
        id: "cover",
        type: "cover",
        vars: {
          title: "YOU GOT",
          subtitle: "goT",
          envelopeSrc: "/presets/stickers/you-got-mail.png",
        },
        ui: {
          stickers: [],
          buttonLabels: {},
          buttonBehavior: "normal",
        },
        next: {
          default: "letter",
        },
      },

      // ─── Screen B: Letter ───
      {
        id: "letter",
        type: "letter",
        vars: {
          title: "HI BEEFYS",
          body: "HI MGA KUPAL, HAPPY VALENTINES HAHSDHSA WALA AKONG MAGAWA SO APPRIECIATE NYO NA TOH",
          stickerSrc: "/presets/stickers/round-flower.png",
        },
        ui: {
          stickers: [],
          buttonLabels: { next: "Next ->" },
          buttonBehavior: "normal",
        },
        next: {
          default: "question",
        },
      },

      // ─── Screen C: Question ───
      {
        id: "question",
        type: "question",
        vars: {
          header: "BUT OFC TATANUNGIN KO MUNA KAYO.. \ud83e\udd14",
          question: "Will you be my Valentine ?",
          stickerSrc: "/presets/stickers/round-flower.png",
        },
        ui: {
          stickers: [],
          buttonLabels: {},
          buttonBehavior: "normal",
        },
        next: {
          onYes: "accepted",
          onNo: "decline-1",
        },
      },

      // ─── Screen D: Decline slides ───
      {
        id: "decline-1",
        type: "decline",
        vars: {
          header: "BUT OFC TATANUNGIN KO MUNA KAYO.. \ud83e\udd14",
          question: "Will you be my Valentine ?",
          reactionText: "sabi na eh iprepress yung no. ayaw ng yes :( ?",
          stickerSrc: "/presets/stickers/round-flower.png",
        },
        ui: {
          stickers: [],
          buttonLabels: {},
          buttonBehavior: "shrink",
        },
        next: {
          onYes: "accepted",
          onNo: "decline-2",
        },
      },
      {
        id: "decline-2",
        type: "decline",
        vars: {
          header: "BUT OFC TATANUNGIN KO MUNA KAYO.. \ud83e\udd14",
          question: "Will you be my Valentine ?",
          reactionText: "pakipot ah lala nyo press nyo na check awt",
          stickerSrc: "/presets/stickers/pink-flower.png",
        },
        ui: {
          stickers: [],
          buttonLabels: {},
          buttonBehavior: "shrink",
        },
        next: {
          onYes: "accepted",
          onNo: "decline-3",
        },
      },
      {
        id: "decline-3",
        type: "decline",
        vars: {
          header: "BUT OFC TATANUNGIN KO MUNA KAYO.. \ud83e\udd14",
          question: "Will you be my Valentine ?",
          reactionText: "edi wow, dali na",
          stickerSrc: "/presets/stickers/blue-flower.png",
        },
        ui: {
          stickers: [],
          buttonLabels: {},
          buttonBehavior: "shrink",
        },
        next: {
          onYes: "accepted",
          onNo: "decline-4",
        },
      },
      {
        id: "decline-4",
        type: "decline",
        vars: {
          header: "BUT OFC TATANUNGIN KO MUNA KAYO.. \ud83e\udd14",
          question: "Will you be my Valentine ?",
          reactionText: "OH WALA NG X PRESS NYO NA LALA",
          stickerSrc: "/presets/stickers/orange-flower.png",
        },
        ui: {
          stickers: [],
          buttonLabels: {},
          buttonBehavior: "hide",
        },
        next: {
          onYes: "accepted",
        },
      },

      // ─── Screen E: Accepted ───
      {
        id: "accepted",
        type: "accepted",
        vars: {
          title: "YAY!! HAPPY VALENTINES DAY MGA EAs",
          stickerSrc: "/presets/stickers/pink-flower.png",
        },
        ui: {
          stickers: [],
          buttonLabels: { next: "Next ->" },
          buttonBehavior: "normal",
        },
        next: {
          default: "end",
        },
      },

      // ─── Screen F: End ───
      {
        id: "end",
        type: "end",
        vars: {
          title: "AS FOR THE SUPRISE",
          body: "check nyo discord lol",
          exitMessage: "EXIT NYO na website babush",
          imageSrc: "",
        },
        ui: {
          stickers: [],
          buttonLabels: {},
          buttonBehavior: "normal",
        },
        next: {},
      },
    ],
  };
}
