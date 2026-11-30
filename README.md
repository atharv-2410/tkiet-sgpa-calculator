# TKIET SGPA Calculator

A web-based SGPA (Semester Grade Point Average) calculator for students of **Tatyasaheb Kore Institute of Engineering & Technology (TKIET), Warananagar** (Autonomous), specifically designed for Third Year Semester V - Department of Computer Science & Business Systems (CSBS).

## Features
- **Dynamic Subject Breakdown**: Supports ISE (out of 40) + ESE (out of 60) for Theory courses and Practical marks (out of 100) for Labs.
- **Custom Electives**: Allows custom course name entry for MDM-3 and OE-2 subjects.
- **Instant SGPA Calculation**: Automated grade point assignment and weighted credit calculation.
- **Printable Result Sheet**: Formatted print preview suitable for downloading as PDF or printing.
- **Fast & Responsive**: Mobile-friendly, pure HTML/CSS/JS with zero dependencies.

---

## Deploy to Vercel

This repository is ready to deploy directly to [Vercel](https://vercel.com/) with zero configuration.

### Option 1: Vercel Dashboard (Recommended)
1. Go to [vercel.com](https://vercel.com/) and sign in.
2. Click **Add New...** > **Project**.
3. Import your GitHub repository: `atharv-2410/tkiet-sgpa-calculator`.
4. Keep the default settings (**Framework Preset**: *Other*, **Root Directory**: `./`).
5. Click **Deploy**.

### Option 2: Vercel CLI
If you have Node.js and the Vercel CLI installed:
```bash
npx vercel
```
To deploy directly to production:
```bash
npx vercel --prod
```

---

## Local Development

No build step or server is required. You can simply double-click `index.html` to open it in your browser, or serve it locally with:

```bash
# Using Python
python -m http.server 3000

# Using Node.js
npx serve .
```
Then visit `http://localhost:3000`.
