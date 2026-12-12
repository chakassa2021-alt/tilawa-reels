# Tilawa Reels – Android app

You do not need Android Studio. GitHub builds the APK for you, for free.

1. Create a free account at github.com and make a new repository (private is fine).
2. Upload everything in this folder to it, including the hidden `.github` folder.
   (On the repository page: Add file > Upload files. Drag the unzipped folder contents in.)
3. Open the Actions tab, choose "Build Android APK", then Run workflow. It takes about 5 minutes.
4. When it finishes, open the run and download "TilawaReels-apk" from the Artifacts section.
   Unzip it to get app-debug.apk.
5. Send the APK to your phone and open it. Android will ask you to allow installs from this source.

Notes
- The app needs internet access for the Quran text, recitation audio and fonts.
- Videos are saved through the Android share sheet: choose Save to device, Drive, or share straight to Instagram, TikTok or WhatsApp.
- Stay in the app while a video is recording.
- To change the app name or id, edit capacitor.config.json. The web app itself is www/index.html.
