# SPEC.md — “You Got Mail” Valentine Web App (Next.js + MDX + Share Links)

## 1) Overview
A cute, animated, mobile-first Valentine “mail” webapp you can personalize per recipient and share as a link. The experience follows a short interactive story:
1) **Cover** (“you got mail” vibe)  
2) **Letter page** (greeting + short message + Next)  
3) **Question page** (“Will you be my Valentine?”) with **Yes / No**  
4) If **No**, show playful “retry” pages (different lines + stickers) and eventually make it easy to choose **Yes**  
5) If **Yes**, show **Happy Valentine’s** final page + optional Next / closing

Personalization is done via:
- **MDX** (easy to edit rich text + embeds)
- A **dynamic editor** UI that can change titles/messages/images/stickers per recipient
- A **generated shareable link** per recipient (slug)

## 2) Goals
- Build the interactive flow shown in the screenshots (mail cover → letter → question → outcomes).
- Allow fast customization per person (text, images, stickers, button labels, final screen).
- Beautiful animations + transitions (page transitions + micro-interactions).
- Generate a shareable link that renders that recipient’s customized experience.

## 3) Non-Goals
- No user tracking, cross-site tracking, or invasive analytics.
- No “trap” behaviors (e.g., disabling back/exit). The experience can be teasing, but must remain user-friendly and dismissible.

## 4) Tech Stack
- **Next.js (App Router)** + TypeScript
- **Tailwind CSS** for styling
- **Framer Motion** for animations/transitions
- **MDX** for content authoring  
  - Recommended: `next-mdx-remote` (RSC-friendly approach) or `@next/mdx` depending on chosen pipeline
- Storage (pick one; implement in a swappable repository pattern):
  - **Option A (Recommended): Supabase** (Postgres + auth + storage)
  - **Option B: SQLite (Turso) / Prisma**
  - **Option C: Vercel KV** (lightweight, but less ideal for MDX blobs)

## 5) UX / Flow Specification (Screens)
### 5.1 Screen A — Cover (Mail)
**Purpose:** Hook + theme setup  
**UI:**
- Background: pink grid + floral elements
- Large decorative “YOU GOT” text
- Envelope graphic (clickable / tap to open)

**Actions:**
- Tap envelope → transitions to Screen B (Letter)

**Animation:**
- Envelope bounce on idle
- On click: envelope “opens” (scale + rotate + slight pop), then page transition

---

### 5.2 Screen B — Letter Page
**Purpose:** Show greeting and short letter.  
**UI:**
- Paper texture card centered with:
  - Title (e.g., “HI BEEFY’S”)
  - Body text (short message)
  - “Next →” button
- Stickers/decorations in corners

**Actions:**
- Next → Screen C (Question)

**Animation:**
- Paper card slides up + slight tilt
- Button hover/press micro animation

---

### 5.3 Screen C — Question (Yes/No)
**Purpose:** Ask “Will you be my Valentine?”  
**UI:**
- Same paper card style
- Main question text
- Two buttons:
  - ✅ Yes (prominent)
  - ❌ No

**Actions:**
- Yes → Screen E (Accepted / Final)
- No → Screen D (Decline reaction)

**Animation:**
- Buttons wobble on entry (gentle)
- Yes button glows subtly

---

### 5.4 Screen D — Decline Reactions (Multiple Steps)
**Purpose:** Playful “nooo” reactions like your screenshots.  

**Behavior:**
- Each time user presses ❌ No, advance to the next “reaction slide”.
- After N steps, either:
  - Hide/move the ❌ button, OR
  - Make ✅ button huge, OR
  - Convert ❌ into “Are you sure?” that still allows a “No (end)” option (recommended for friendliness)

**Data-driven:** Reaction slides are defined per recipient (via editor/MDX/config).

**Animation:**
- Sticker pop-in
- ❌ button may “dodge” taps (optional), but keep it light and not frustrating:
  - max 2–3 dodges, then offer a clear exit (e.g., “Ok ok, I’ll stop 😭” → end screen)

---

### 5.5 Screen E — Accepted / Final
**Purpose:** Happy ending screen (“YAY!! HAPPY VALENTINE’S DAY…”)  

**UI:**
- Big title
- Cute sticker/character
- Optional:
  - Confetti effect
  - “Next →” to show a final personal note OR a gallery of photos

**Animation:**
- Confetti burst (canvas or lightweight confetti lib)
- Card bounce-in + sparkle

---

## 6) Content Model (Recipient Experience)
Each shared link maps to a **Recipient Experience** record.

### 6.1 Data Schema (logical)
**RecipientExperience**
- `id` (uuid)
- `slug` (unique string, used in URL)
- `title` (string) — cover/letter headline
- `theme` (json) — colors, fonts, background preset, paper preset
- `assets` (json) — envelope image, stickers list, optional audio
- `steps` (json array) — the story flow:
  - cover
  - letter
  - question
  - declineSlides[] (0..N)
  - accepted

**MDX Content**  
Two supported approaches (choose one):

**Approach A (Recommended): MDX “template” + variables**
- Store MDX templates in repo (versioned)
- Store per-recipient variables in DB
- Render MDX with injected variables/components

**Approach B: Full MDX per recipient**
- Store MDX string in DB per step
- Compile server-side on request (cache result)

### 6.2 Step Definition
Each step has:
- `id` (string)
- `type` ("cover" | "letter" | "question" | "decline" | "accepted" | "end")
- `mdx` (string or template reference)
- `ui` (json)
  - stickers placements
  - button labels
  - button behavior overrides
  - background preset
- `next` rules:
  - for question: `onYes`, `onNo`

## 7) Routing (Next.js App Router)
- `/` → landing (optional). Could redirect to `/v/demo`
- `/v/[slug]` → play recipient experience
- `/editor` → create/edit experiences (protected)
- `/api/experience`
  - `POST /api/experience` create
  - `PUT /api/experience/[id]` update
  - `GET /api/experience/[slug]` fetch public experience config
- `/api/upload` (if using file uploads)
- `/v/[slug]/preview` (optional, editor preview mode)

## 8) Player Architecture
### 8.1 Core Components
- `<ExperiencePlayer experience={...} />` — manages current step index/state and transitions
- `<PaperCard />` — reusable layout (paper texture)
- `<StickerLayer stickers={...} />` — absolute-positioned decorative elements
- `<ChoiceButtons yes no />`
- `<MDXRenderer mdx source components />`
- `<Confetti />` — on accepted

### 8.2 State Machine
Use a small state machine approach:
- `currentStepId`
- `history[]`
- `declineCount`
- transitions triggered by button actions

## 9) MDX System
### 9.1 MDX Components Available
Expose small, friendly components in MDX:
- `<Title>`, `<Subtitle>`, `<KawaiiSticker src />`
- `<Choice yesLabel noLabel />` (only on question step)
- `<NextButton />`
- `<ImageCard src caption />`
- `<AudioCue src autoplay />` (optional, off by default)

### 9.2 Example MDX (Letter)
```mdx
<Title>Hi {vars.nickname} 💌</Title>

I made this tiny letter for you.
Happy Valentine’s Day! 🌸

<NextButton label="Next →" />
```

### 9.3 Rendering Strategy
- Server fetch experience by `slug`
- Render current step MDX via MDX compiler
- Cache compiled output per step (in-memory + edge cache headers)

## 10) Dynamic Editor (Customizability)
### 10.1 Editor Features
Create/edit per recipient:
- Slug (auto-generated, editable)
- Recipient nickname
- Cover text
- Letter title + body
- Question text
- Decline slides: each slide has text + sticker + button behavior
- Accepted screen: title + message + sticker/image
- Upload/select images (stickers, photos)
- Theme presets: background preset, paper preset, accent colors
- Preview link

### 10.2 Editor UX
- Left panel: steps list (Cover, Letter, Question, Declines, Accepted)
- Center: live preview (mobile frame)
- Right panel: properties for selected step
- “Save” + “Copy Share Link”

### 10.3 Auth / Protection
Minimum viable:
- Editor protected with a single password env var (simple)
Better:
- Supabase Auth (email magic link) + RLS
- Only owner can edit their experiences

## 11) Share Link Generation
When you click “Create Experience”:
- Generate `slug = randomReadableSlug()` (e.g., `bee-feb14-8xk2`)
- Save to DB
- Return share URL: `/v/${slug}`

Optional:
- Add query `?from=arione` purely decorative

## 12) Animations & Transitions (Design Requirements)
Use Framer Motion:
- Page transitions: fade + slight slide + scale
- Card entrance: spring (gentle)
- Stickers: pop (scale 0.8 → 1, rotate a bit)
- Buttons: hover pulse, tap scale down

Performance constraints:
- Target smooth 60fps on mid-range Android
- Avoid heavy filters; prefer pre-rendered PNGs/WebP
- Use `next/image` with optimized sizes

## 13) Accessibility & Safety
- Buttons large enough for thumbs
- Ensure text contrast on paper
- Respect reduced motion: if `prefers-reduced-motion`, reduce/disable major animations
- No dark patterns:
  - Always allow the user to leave (normal browser back works)
  - If “No” is teased, eventually provide an “End” option

## 14) Data & Storage Details
### 14.1 If using Supabase
Tables:
- `experiences` (id, slug, owner_id, json_config, created_at, updated_at)

Storage:
- `assets/` bucket for images

RLS:
- Public read by slug (only for public-safe fields)
- Owner can write

### 14.2 If using Prisma + SQLite/Turso
- `Experience` table with `slug` unique and `config` JSON column

## 15) Testing
- Unit tests: slug generator, step transitions, decline logic
- Integration: editor save → link works
- Visual: basic Playwright tests for flow:
  - cover → letter → question → yes → final
  - question → no x3 → decline slides rotate

## 16) Acceptance Criteria
- A user can create a new experience in `/editor`, customize text/images, save, and get a share link.
- Visiting `/v/[slug]` plays the correct flow with animations.
- Decline path cycles through configured slides.
- Accepted screen shows final content and confetti (optional).
- MDX content is editable without touching core UI code.
- Mobile-first layout matches the vibe of the screenshots (paper card, pink background, stickers).

## 17) Suggested Project Structure
```
app/
  v/[slug]/page.tsx
  editor/page.tsx
  api/
    experience/route.ts
    experience/[id]/route.ts
components/
  ExperiencePlayer.tsx
  PaperCard.tsx
  StickerLayer.tsx
  ChoiceButtons.tsx
  MDXRenderer.tsx
  Confetti.tsx
content/
  templates/
    cover.mdx
    letter.mdx
    question.mdx
    decline.mdx
    accepted.mdx
lib/
  db.ts
  experienceRepo.ts
  mdx.ts
  slug.ts
  theme.ts
types/
  experience.ts
public/
  presets/
    backgrounds/
    stickers/
```

## 18) Open Decisions (Implementer Chooses)
- Storage: Supabase vs Prisma/Turso
- MDX: template+vars (recommended) vs full MDX per step in DB
- Auth: simple password gate vs Supabase Auth

---
END
