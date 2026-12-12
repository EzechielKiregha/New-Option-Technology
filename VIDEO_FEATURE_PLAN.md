# Product video feature plan

Future product video support is reserved through an optional `Product.videoUrl` field. The first release should support TikTok links and a TikTok badge on product cards. Selecting the badge can switch the card gallery to a video preview/thumbnail; selecting that preview should open a lightweight dialog with the TikTok embed or external link. Keep standard product navigation and image swiping unchanged when no video URL is present.

Before implementation, confirm TikTok embed behavior on mobile, provide a poster/thumbnail fallback when embeds are blocked, and lazy-load video/embed content so product grids stay fast. A separate latest videos section can use the same video metadata once products have links.
