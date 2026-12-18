BookVoice FM Website - Complete Source Code
Current build exported 17 December 2026

WHAT IS IN THIS FOLDER
  index.html          The website page and structure
  css/styles.css      All website styling
  js/main.js          All website pages, content, navigation and player code
  assets/images/      321 image files: book covers, author and host photos,
                      logo/emblem and other website images
  assets/audio/       4 MP3 files
  README.txt          These instructions

Total: 329 files. The website references 296 separate image/audio
files, and every one of them is included in the folders above. The assets are
separate files, not embedded inside index.html.

AUDIO FILES
  - roger-darnell-arc-of-the-poet.mp3 (17,927,881 bytes)
  - rosina-lippi-sweet-blue-distance.mp3 (29,219,158 bytes)
  - story-cask-of-amontillado.mp3 (10,082,581 bytes)
  - story-mammon-and-the-archer.mp3 (9,771,613 bytes)

HOW TO PUT IT ON HOSTING
1. Unzip the archive.
2. Open the bookvoice-fm-website-source folder.
3. Upload EVERYTHING INSIDE that folder to the website root of your hosting
   (usually public_html), keeping the css, js and assets folders exactly as
   they are. Do not upload index.html on its own.
4. When the upload finishes, index.html should sit directly in the website
   root, with css/, js/ and assets/ beside it.
5. Turn on HTTPS/SSL for the domain in the hosting control panel, then open
   the site and test the home page, Library covers, Authors photos and the
   audio player.

GOOD TO KNOW
- This is a static website. It needs no build step, database, PHP or server
  application - any ordinary web hosting can serve it.
- Page addresses use the #/ form (for example #/library), so no special
  server rewrite rules are needed.
- Keep the file and folder names exactly as they are, including capital and
  small letters. Renaming or moving files will break images or audio.
- The MP3 files are large and uncompressed. If the hosting file manager has
  an upload size limit, upload by FTP/SFTP or raise the limit, and check that
  all 4 MP3 files arrived complete.
- The fonts load from Google Fonts, and book/social links point to Amazon,
  TikTok, Instagram and WhatsApp, so those parts need an internet connection.
- If changing hosting or nameservers for bookvoicefm.com, carry over the
  existing MX, SPF, DKIM and DMARC email records first, or the BookVoice FM
  mailboxes can stop working.
- Keep this zip as your backup of the 17 December 2026 build.
