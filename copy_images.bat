@echo off
echo Creating images directory...
mkdir images 2>nul
echo.
echo Copying generated images...
copy "C:\Users\HP\.gemini\antigravity\brain\74c6390c-a04b-4b57-8a3e-5384e8dbe4b0\cafe_interior_story_1775196317320.png" "images\cafe_interior.png"
copy "C:\Users\HP\.gemini\antigravity\brain\74c6390c-a04b-4b57-8a3e-5384e8dbe4b0\coffee_drink_1_1775196342217.png" "images\coffee.png"
copy "C:\Users\HP\.gemini\antigravity\brain\74c6390c-a04b-4b57-8a3e-5384e8dbe4b0\matcha_flapjacks_1775196365397.png" "images\matcha.png"
echo.
echo Images successfully copied to your workspace!
echo You can now refresh your browser.
pause
