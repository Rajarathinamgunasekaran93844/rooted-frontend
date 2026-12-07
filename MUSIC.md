# Instrument music tracks

`public/music/` contains 30-second MP3 listening previews. Full recordings must
live in `rooted-backend/rooted-backend/src/main/resources/private-music/` so the
public site cannot link to the paid files directly. Keep the same filename in
both locations for each recording:

- `yal.mp3` (Sound 1), `yal-2.mp3` (Sound 2), `yal-3.mp3` (Sound 3)
- `kinnaram.mp3` (Sound 1), `kinnaram-2.mp3` (Sound 2)
- `panchamuga_vaathiyam.mp3`
- `tutari.mp3`
- `parai.mp3`
- `thudi.mp3`
- `nedunthaarai.mp3`

The instrument detail page plays the public preview. The download form records
the buyer email and selected sound, opens Razorpay Checkout, and unlocks only
that private full recording after the backend confirms a captured payment.
Download access is bound to the purchase session and expires 24 hours after
payment confirmation.

The configured test prices are ₹99 for Sound 1, ₹149 for Sound 2, and ₹200 for
Sound 3. Prices are configured in paise through `MUSIC_SOUND_PRICES_PAISE` in
the backend environment. Tracks without a private full recording are not
offered for purchase even if the instrument page includes that sound number.

When adding a recording, place the full MP3 only in the backend private folder
and a short preview in `public/music/`. Use the instrument slug as the filename;
number alternate sounds from 2 onward (for example, `kinnaram-2.mp3`). The
backend scans private MP3s at startup and updates its music catalog table.
