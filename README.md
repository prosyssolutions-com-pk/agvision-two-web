
# 🌾 AgVision Two — Multi-Tenant AgriTech Packhouse & Mandi Portal

![Status](https://shields.io/badge/Status-Completed-success)
![Next.js](https://shields.io/badge/next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![Supabase](https://shields.io/badge/supabase-black?logo=supabase&style=for-the-badge")
![vercel](https://shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)
![Android APK](https://shields.io/badge/Android-3DDC84?logo=android&logoColor=white)

**AgVision Two** is a multi-tenant web dashboard and real-time packhouse operations portal built for agricultural exporters and mandi operators. It connects floor-level mobile produce scanners to a live cloud command center with instant PKR/USD valuation, crate-to-tonnage tracking, and client-side dual-currency reporting.

---

## 🚀 Live Deployment & Mobile App

* **Live Web Portal:** [https://vercel.app](https://agvision-two-4s2v64ejl-zohair-faruqis-projects.vercel.app/) *(Replace with your live Vercel URL)*
* **Direct Android Scanner Download:** Available directly on the Home page (`AgVision_Two_v1.0.0.apk` — 27.3 MB `arm64-v8a` release via GitHub Releases).

---

## ✨ Key Features

* **Multi-Tenant Packhouse Isolation:** Self-service packhouse onboarding (`/signup`) backed by Supabase Row-Level Security (RLS) so each organization's inventory, rates, and operators remain strictly isolated.
* **Live Mandi Rate & Unit Engine:** Set daily **PKR** and **USD** market rates per crop and automatically convert floor scans across **Crates**, **Kilograms (Kg)**, and **Metric Tons**.
* **Real-Time Floor Feed:** Powered by Supabase Realtime subscriptions to display incoming crate scans, quality grades, and operator activity without page reloads.
* **Zero-Storage Dual-Currency Reports:** Generate instant **PDF** and **CSV** export statements in PKR and USD directly in the browser with zero server storage overhead.
* **Operator Access Control:** Create and manage dedicated floor-scanner logins for packhouse staff from the admin dashboard.

---

## 📸 Screenshots

| Live Dashboard & Mandi Rates | Real-Time Crate Feed & Reports |
| :---: | :---: |
| ![BI Dashboard Preview](./screen_shots/BI-dashboard.png) | ![Reports Preview](./screen_shots/grade-volume.png) |
| Hero | About |
| ![Home](./screen_shots/home.png) | ![About](./screen_shots/about.png) |
| Operator | PDF |
| ![Mobile Operator](./screen_shots/create-mobile-operator-account.png) | ![PDF](./screen_shots/PDF-Mobile-Operator.png) |
| Gratde & volume  |Contact|
|![Grade Volume](./screen_shots/grade-volume.png) | !
|![contact](./screen_shots/contact.png) |
---

## 🛠️ Tech Stack

* **Frontend:** Next.js, React, Tailwind CSS
* **Backend & Database:** Supabase (PostgreSQL, Auth, Realtime, Row-Level Security)
* **Hosting & CI/CD:** Vercel (Auto-deployed from GitHub)
* **Mobile Companion:** `AgVision_two_Scanner` (Flutter Android App)

---

## ⚙️ Local Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com
   cd AgVision_Two
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

