# Gestion des étudiants — TP déploiement Next.js + Neon + Vercel

## 1. Installer
    npm install

## 2. Base Neon
- Créer le projet `gestion_etudiants` sur neon.com
- Ouvrir le SQL Editor, coller et exécuter `schema.sql`
- Connect → copier la connection string (avec `sslmode=require`)

## 3. Tester en local
- Copier `.env.example` en `.env.local` et coller l'URL Neon dans `DATABASE_URL`
- `npm run dev` → http://localhost:3000 et http://localhost:3000/api/students
- `npm run build` doit réussir

## 4. GitHub (dépôt vide nommé gestion-etudiants)
    git init
    git add .
    git commit -m "Initialisation de la plateforme"
    git branch -M main
    git remote add origin URL_DU_REPOSITORY
    git push -u origin main
Vérifier que `.env.local` N'apparaît PAS sur GitHub.

## 5. Vercel
- Add New → Project → importer `gestion-etudiants`
- Environment Variables : `DATABASE_URL` = URL Neon (pas de préfixe NEXT_PUBLIC_)
- Deploy → ouvrir https://<projet>.vercel.app/api/students

## 6. Mise à jour automatique
Modifier le titre dans `app/page.tsx`, puis git add / commit / push → Vercel redéploie.
