# Cronache del Vento - New Islands, Story Quests & HD-2D Visual Expansion

An implementation plan to expand the retro HD-2D RPG adventure game *Cronache del Vento* with new explorable island regions, engaging story quests, and enhanced pixel art tile sets and map design.

## User Review & Critical Decisions

> [!IMPORTANT]
> Based on your feedback, we are prioritizing new story quests, expanding the archipelago with new explorable islands, and enriching the HD-2D pixel art style and map design.

- **Confirmed Feature Priority**: New story quests & islands to explore.
- **Confirmed Aesthetic Focus**: Expanding retro HD-2D pixel art style and map design.

## 1. Overview & Core Concept

- **What It Does**: Adds new chapter arcs, dynamic island maps with distinct wind-themed biomes (e.g., Sky Shrines, Whispering Canyons, Floating Archipelagos), and deeper story quests involving new characters, lore, and secret treasures.
- **Target Audience**: Retro RPG enthusiasts and fans of classic JRPGs and HD-2D aesthetics.
- **Key Value**: Delivers extended gameplay hours, richer world exploration, and enhanced visual depth.

## 2. User Experience & Visual Design

- **Key User Flows**: 
  1. World map navigation from the airship/wind currents to newly unlocked island ports.
  2. NPC dialogue interactions and quest tracking in updated towns and dungeons.
  3. Exploratory puzzle solving and combat encounters utilizing expanded tile graphics.
- **Visual Identity & Theme**:
  * *Aesthetic Direction*: Classic 16-bit JRPG HD-2D style with layered parallax sky/wind effects, dynamic lighting, and detailed pixel art tiles.
  * *Color Palette & Mood*: Deep midnight blues (`#0b0d14`), warm amber torch/lantern glow, vibrant wind-blue sky accents, and rich earthy terrain tones.

## 3. Key Product Decisions & Trade-Offs

- **Decision 1**: Modular quest & island data structure.
  - *Chosen Approach*: Expand the existing JavaScript game loop (`index.html` / `hd2d.js`) with structured map arrays, quest flags, and expanded NPC scripts.
  - *Why*: Maintains instant load times and rock-solid browser performance without external asset pipeline bloat.
- **Decision 2**: Preserving existing game mechanics.
  - *Chosen Approach*: Build on top of the established canvas renderer and input handling system.
  - *Why*: Ensures seamless compatibility with saves and mobile/desktop controls.

## 4. Technical Architecture & Data Strategy

```
┌────────────────────────────────────────────────────────┐
│                        index.html                      │
│   (Canvas HD-2D Renderer, Audio Engine, Input, UI)     │
└──────────────────────────┬─────────────────────────────┘
                           │
       ┌───────────────────┴───────────────────┐
       ▼                                       ▼
┌──────────────┐                       ┌──────────────┐
│  World Map   │                       │ Quest & NPC  │
│  & Islands   │                       │  Databases   │
└──────────────┘                       └──────────────┘
```

- **Data Model & State**: LocalStorage persistence for quests, inventory, unlocked islands, and player progression.
- **Map & Quest Integration**: New grid data arrays for island exploration, trigger events for quest progression, and rendered sprite additions.
