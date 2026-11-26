# 🎙️ Voice & Audio Introduction Profile Clips Architecture

This document describes the audio intro clip recording/upload pipeline, static file storage, and the interactive `<AudioPlayerCard />` player widget.

---

## 📐 Voice Intro Processing & Audio Player Flow

```mermaid
sequenceDiagram
    autonumber
    actor Alumni
    participant Profile as Alumni Profile Settings
    participant API as Express API User Router
    participant Multer as Multer Audio Filter
    participant Storage as Server Uploads Directory
    participant DB as MongoDB User Collection
    actor Student
    participant Card as Audio Player Card Component

    Alumni->>Profile: Record or Upload Voice Intro Audio Clip MP3 or WAV
    Profile->>API: POST Voice Intro Upload Endpoint
    API->>Multer: Validate Audio Mime Types for MPEG WAV or WEBM
    Multer->>Storage: Save File to Server Uploads Directory
    API->>DB: Update Alumni Voice Intro URL Profile Field
    API-->>Profile: Return 200 OK and Relative Audio URL

    Student->>Card: View Alumni Directory Card
    Card->>Storage: Stream Audio File from Voice Intro URL
    Student->>Card: Click Play or Pause Button
    Card->>Card: Toggle Playhead Progress Timer and Animated Equalizer Waves
```

---

## 🎨 UI Component Architecture (AudioPlayerCard Component)

```mermaid
graph TD
    Widget["AudioPlayerCard Component"] --> Controls["Play and Pause Control Icons"]
    Widget --> Timer["Playhead Progress Timer Display"]
    Widget --> Equalizer["Animated Equalizer Soundwaves"]
    Widget --> HTML5Audio["HTML5 Audio Element Ref"]
```
