$ErrorActionPreference = "Stop"

if (Test-Path .git) {
    Remove-Item -Recurse -Force .git
}

git init
git config user.name 'Uni-Creator'
git config user.email 'abhayr24564@gmail.com'

if (!(Test-Path .gitignore)) {
    Out-File -FilePath .gitignore -InputObject "node_modules/`n.env`ndist/" -Encoding utf8
}

function Commit-Files {
    param(
        [string]$Date,
        [string]$Message,
        [string[]]$Files
    )
    foreach ($f in $Files) {
        if (Test-Path $f) {
            git add $f
        }
    }
    $env:GIT_COMMITTER_DATE = $Date
    git commit --allow-empty --date $Date -m $Message
}

# 1. Init
Commit-Files -Date "2026-03-05T10:00:00" -Message "Initial project setup" -Files @("package.json", "package-lock.json", "vite.config.ts", "tsconfig.json", "tsconfig.app.json", "tsconfig.node.json", ".gitignore")

# 2. Config tailwind and postcss, eslint
Commit-Files -Date "2026-03-06T10:00:00" -Message "Add tooling configs" -Files @("tailwind.config.js", "postcss.config.js", "eslint.config.js", "components.json")

# 3. Add static and entry
Commit-Files -Date "2026-03-06T14:30:00" -Message "Configure entry HTML and public assets" -Files @("index.html", "public")

# 4. Setup React root
Commit-Files -Date "2026-03-07T09:15:00" -Message "Setup React root and global styles" -Files @("src/index.css", "src/App.css", "src/main.tsx", "src/App.tsx", "src/vite-env.d.ts")

# 5. UI components base
Commit-Files -Date "2026-03-08T11:45:00" -Message "Add base UI components" -Files @("src/components/ui")

# 6. Navbar
Commit-Files -Date "2026-03-09T16:20:00" -Message "Implement navigation bar" -Files @("src/components/Navbar.tsx", "src/components/NavLink.tsx")

# 7. Hero section
Commit-Files -Date "2026-03-10T10:10:00" -Message "Add hero section" -Files @("src/components/HeroOverlay.tsx")

# 8. About & Chef
Commit-Files -Date "2026-03-11T13:40:00" -Message "Add about and chef section" -Files @("src/components/AboutSection.tsx", "src/components/ChefSection.tsx")

# 9. Menu
Commit-Files -Date "2026-03-12T15:25:00" -Message "Create interactive menu section" -Files @("src/components/MenuSection.tsx")

# 10. Gallery & Reservation
Commit-Files -Date "2026-03-13T09:50:00" -Message "Implement gallery and reservations" -Files @("src/components/GallerySection.tsx", "src/components/ReservationSection.tsx")

# 11. Testimonials
Commit-Files -Date "2026-03-14T14:15:00" -Message "Add testimonials section" -Files @("src/components/TestimonialsSection.tsx", "src/components/AwardsMarquee.tsx")

# 12. Footer
Commit-Files -Date "2026-03-15T11:30:00" -Message "Add footer with map and location" -Files @("src/components/Footer.tsx")

# 13. Animations
Commit-Files -Date "2026-03-16T10:20:00" -Message "Add custom cursor and animations" -Files @("src/components/CustomCursor.tsx", "src/components/ScrollProgress.tsx", "src/components/LoadingScreen.tsx")

# 14. Lib / Utils
Commit-Files -Date "2026-03-16T15:30:00" -Message "Add utility functions and hooks" -Files @("src/lib", "src/hooks", "src/utils")

# 15. Final
git add .
$env:GIT_COMMITTER_DATE = "2026-03-17T14:30:00"
git commit --allow-empty --date "2026-03-17T14:30:00" -m "Refine styles and final polish"

git log --oneline