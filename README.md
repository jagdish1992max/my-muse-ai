# My Muse AI — Free Personal AI Agent APK

Yeh ek ready-to-build **Muse-style Personal AI Agent Android app** hai jo aap **bina PC ke** seedha apne phone se (Termux + GitHub Actions) **100% free** mein `.apk` bana sakte ho.

## Included Features (All-in-One)
- **Chat + Tool Calling AI Agent** (Gemini API ya OpenRouter free models)
- **Approval-First Action Cards** (`Approve` / `Reject` before saving or opening anything)
- **Long-Term Memory** (AI aapki preferences/facts remember karta hai)
- **Expense Tracker** (₹ total auto-calculate)
- **Tasks & Reminders** (Mark done / delete)
- **Notes / Ideas**
- **WhatsApp & Email Draft Launcher** (Approve par pre-filled app khulta hai)
- **Voice Mode** (Mic input + Audio reply)
- **Activity Log** (Approved & Rejected actions ka record)
- **Custom Persona** (Apna Agent Name, Tone aur API key Settings mein set karein)

## Mobile se Free APK Kaise Banayein (3 Steps)
1. **GitHub par naya repo banao** (e.g. `my-muse-ai`).
2. **Termux se files push karo**:
   ```bash
   cd my-muse-ai
   git init
   git add .
   git commit -m "Initial Muse AI Agent"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/my-muse-ai.git
   git push -u origin main
   ```
3. **APK Download karo**:
   - GitHub repo → **Actions** tab → `Build Android APK` workflow (3–5 min lagenge).
   - Complete hone par niche **Artifacts** se `My-Muse-AI-APK` download karo, unzip karo, aur `app-debug.apk` install kar lo!

## App Setup
1. App kholo → **Settings** tab mein jao.
2. Provider choose karo (`Gemini` ya `OpenRouter`).
3. Apni free API key paste karo (local phone storage mein safe rehti hai).
4. **Chat** tab par aao aur test karo:
   - `"Aaj chai aur petrol ke 250 rupaye kharch hue"`
   - `"Kal subah 8 baje gym ka reminder task banao"`
   - `"Mera naam JD hai aur mujhe Hinglish pasand hai, yaad rakhna"`
   - `"Rahul ko WhatsApp draft banao: Bhai kal milte hain 5 baje"`
