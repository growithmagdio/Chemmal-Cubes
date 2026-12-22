# Video slots and Higgsfield prompts

Export H.264 MP4, no audio, 1920x1080 (1080x1920 for mobile), under about 6 MB.
Save it in `public/video/`, then set the file name in `VIDEO` at the bottom of `src/lib/site.ts`.
Settings: 1080p, audio off. Upload the named still from `public/img/` as the frame shown, so the clip matches the page around it.

## intro (5 s, 16:9), introMobile (5 s, 9:16)
End frame: `public/seq/d000.webp` (mobile: `public/seq/m000.webp`), converted to PNG.
> Locked-off wide shot at dusk. A modern villa's concrete ground floor sits lit beside a still pool. Three house-sized cubes, one timber, one white plaster, one bronze, float above it, turning slowly. They descend one after another and settle into place on the ground floor with weight and no bounce. Warm interior lights come on room by room as each lands. Camera does not move. Palms sway very slightly. Ends on the finished villa and holds.

## rental (6 s, 16:9, loops)
Start frame and end frame: `rental.webp`
> Slow sideways dolly through a bright furnished city apartment, late morning. Sheer curtains breathe in a light breeze from the balcony. Sunlight slides across the wall. No people, no text. Camera returns to its starting point so the clip loops.

## penthouse (6 s, 16:9, loops)
Start frame and end frame: `penthouse.webp`
> Slow push into a double-height living room at dusk. The linear fire flickers against black marble, glass globes of the chandelier glow, city windows switch on in the distance. No people, no text. Settles and returns to the start so the clip loops.

## Optional: renovation morph (6 s, 16:9)
Start frame: `before.webp`. End frame: `after.webp`
> Single continuous shot, camera locked. The derelict room rebuilds itself: debris lifts away, plaster smooths, boards turn to pale oak, black marble rises over the chimney breast, furniture settles in, warm light comes on. Ends on the finished room and holds.
The page currently does this as a scroll-controlled wipe between the two stills.
