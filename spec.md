# SignBridge - Sign Language Recognition

## Current State
Previous deployment failed/expired. Need to rebuild the full site from scratch.

## Requested Changes (Diff)

### Add
- Full single-page React app with all 10 sections: Home, About, Problem Statement, Research Survey, Proposed Solution, Prototype/How it Works, Advantages & Disadvantages, Conclusion, References, Team Members
- Dark/light theme toggle persisted in localStorage
- Sticky navigation with smooth scroll to sections
- Live webcam demo section using WebRTC, sending frames to Flask backend at localhost:5000/predict
- Text-to-speech toggle using Web Speech API
- Real-time detected sign display with confidence, non-repeating transcription logic
- Contact form section
- GitHub/project link section
- SDG 11 badge
- Footer
- Backend reference code block (app.py) displayed on site
- Team section: M. Altaf (Mentor), K. Geetha Srivalli (Leader), A. Yasaswini, K.S.N.L. Harini

### Modify
- Nothing (fresh build)

### Remove
- Nothing

## Implementation Plan
1. Build React frontend with all sections, theme toggle, webcam integration, TTS, animations
2. Display Flask backend reference code on site
3. Deploy
