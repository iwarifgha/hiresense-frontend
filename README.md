# HireSense

HireSense is a recruitment platform frontend that connects recruiters and job seekers through a public job application workflow. Recruiters can manage openings and review applications, while candidates can apply directly from a shareable job link and receive an AI-generated match analysis.

## What it does

- **Recruiter workspace:** Sign in to view the dashboard, create and manage jobs, and review applications by job.
- **Shareable job pages:** Each job has a public link. Recruiters can copy it from the job overview and share it with candidates.
- **Candidate applications:** Job seekers can read the job requirements and apply with their name, email, and a PDF or DOCX CV.
- **Application analysis:** After applying, candidates see the match score, matching skills, missing requirements, and analysis returned by the API. Recruiters can review applications, update their status, and access submitted CVs.

## Screenshots

Add screenshots here to showcase the recruiter dashboard, job overview and share link, public application form, and application analysis.

## Built with

React, TypeScript, Vite, Tailwind CSS, React Router, Zustand, and Axios.

## Run locally

You’ll need Node.js/npm and a running HireSense API.

1. Install dependencies:

   ```bash
   npm install
   ```

2. Set the API base URL in `.env` (include the `/api/v1` prefix):

   ```env
   VITE_API_BASE_URL=http://localhost:8000/api/v1
   ```

   Replace the host and port if your API runs elsewhere. The API must allow requests from the frontend origin.

3. Start the development server:

   ```bash
   npm run dev
   ```

## Useful scripts

```bash
npm run build   # Type-check and create a production build
npm run lint    # Run ESLint
npm run preview # Preview the production build locally
```
