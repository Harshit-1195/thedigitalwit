// Every photo on the agency pages, in one place. Pages, the image sitemap, Open Graph share cards
// and structured data all read from here, so alt text, captions and sizes stay consistent.
// Files live in public/photos/ with descriptive, keyword-led names (Google reads file names).
// Source: Pexels (free for commercial use, no attribution required: https://www.pexels.com/license/).

export type Photo = {
  src: string;
  /** What is in the picture, for screen readers and image search. */
  alt: string;
  /** Short visible caption that ties the picture to the topic. */
  caption: string;
  width: number;
  height: number;
};

const p = (file: string, width: number, height: number, alt: string, caption: string): Photo => ({ src: `/photos/${file}.jpg`, width, height, alt, caption });

export const PHOTOS = {
  ctvFamily: p("connected-tv-advertising-family-watching-streaming-tv", 1600, 2400, "A family relaxing on the sofa watching streaming TV together", "Connected TV reaches households on the biggest screen at home."),
  ctvApps: p("ctv-smart-tv-streaming-apps-living-room", 2000, 1334, "A smart TV showing streaming apps, with a phone in hand in a living room", "CTV ads run inside the streaming apps people choose to watch."),
  doohBillboard: p("digital-out-of-home-3d-billboard-city-night", 1600, 1067, "A giant 3D digital billboard lighting up a city plaza at night", "Digital out-of-home: screens in the real world, bought programmatically."),
  socialPhone: p("paid-social-advertising-woman-scrolling-phone", 1600, 2400, "A young woman scrolling her social feed on her phone", "Paid social meets people in the feeds they check every day."),
  socialFriends: p("friends-laughing-social-media-smartphone", 2000, 1333, "Three friends laughing together over a smartphone at home", "Social works when ads feel like part of the conversation."),
  retailShopping: p("retail-media-online-shopping-laptop-card", 1600, 1067, "A woman shopping online on her laptop with a card in hand", "Retail media reaches shoppers at the moment they buy."),
  retailDelivery: p("ecommerce-delivery-packages-doorstep", 2000, 1333, "E-commerce delivery parcels waiting on a doorstep", "Retail media is judged on orders delivered, not clicks."),
  audioHeadphones: p("digital-audio-advertising-woman-headphones", 1600, 2154, "A smiling woman enjoying music on her headphones", "Digital audio reaches people when screens can't."),
  audioPodcast: p("podcast-advertising-studio-recording", 2000, 1333, "Two hosts recording a podcast in a studio with microphones", "Podcast and streaming audio ads, heard in trusted voices."),
  programmaticData: p("programmatic-advertising-campaign-analytics", 1600, 1067, "Campaign charts and analytics on paper, a phone and a laptop", "Programmatic buying runs on data, not guesswork."),
  programmaticDesk: p("programmatic-trading-desk-analyst-monitors", 2000, 1335, "An analyst monitoring live campaign charts across several screens", "Live bids, pacing and quality checked across every campaign."),
  earnedCreator: p("earned-media-creator-filming-video", 1600, 2400, "A smiling creator filming a video with a ring light", "Creators turn brand stories into content people share."),
  earnedPress: p("digital-pr-press-interview-journalists", 2000, 1333, "A spokesperson answering journalists' questions at a press interview", "Digital PR earns coverage in the titles your buyers read."),
  investmentTeam: p("media-investment-team-performance-dashboard", 1600, 900, "A marketing team reviewing a performance dashboard together", "Media budgets managed against business results."),
  teamMeeting: p("b2b-marketing-team-campaign-presentation", 1600, 900, "A team presenting campaign results in a meeting room", "Plans built with your team, reported in business terms."),
  timesSquare: p("geotargeting-times-square-crowd-billboards", 1600, 1067, "Crowds and digital billboards in Times Square", "Geotargeting puts ads where your buyers are."),
  mapPhone: p("geofencing-smartphone-map-location", 2000, 2657, "A hand holding a smartphone showing a city map", "Geofencing reaches devices inside the places that matter."),
  dubai: p("dubai-skyline-night-gcc-media-buying", 2000, 1334, "Dubai skyline and Sheikh Zayed Road lit up at night", "Dubai and the UAE: campaigns in Arabic and English."),
  riyadh: p("riyadh-night-kingdom-centre-saudi-advertising", 2000, 1334, "Riyadh at night with Kingdom Centre and King Fahd National Library", "Saudi Arabia: one of the fastest-growing ad markets in the GCC."),
} satisfies Record<string, Photo>;

/** Per service page: a portrait photo beside the headline and a wide banner below it. */
export const SERVICE_PHOTOS: Record<string, { hero: Photo; banner: Photo }> = {
  programmatic: { hero: PHOTOS.programmaticData, banner: PHOTOS.programmaticDesk },
  social: { hero: PHOTOS.socialPhone, banner: PHOTOS.socialFriends },
  ctv: { hero: PHOTOS.ctvFamily, banner: PHOTOS.ctvApps },
  audio: { hero: PHOTOS.audioHeadphones, banner: PHOTOS.audioPodcast },
  "retail-media": { hero: PHOTOS.retailShopping, banner: PHOTOS.retailDelivery },
  dooh: { hero: PHOTOS.doohBillboard, banner: PHOTOS.timesSquare },
  "earned-media": { hero: PHOTOS.earnedCreator, banner: PHOTOS.earnedPress },
};

/** The homepage gallery: one big picture per channel, each linking to its service page. */
export const HOME_GALLERY: { photo: Photo; slug: string; label: string }[] = [
  { photo: PHOTOS.ctvApps, slug: "ctv", label: "Connected TV" },
  { photo: PHOTOS.audioPodcast, slug: "audio", label: "Podcasts & audio" },
  { photo: PHOTOS.socialFriends, slug: "social", label: "Paid social" },
  { photo: PHOTOS.earnedPress, slug: "earned-media", label: "Digital PR" },
  { photo: PHOTOS.retailDelivery, slug: "retail-media", label: "Retail media" },
];

export const TARGETING_PHOTOS = { hero: PHOTOS.timesSquare, banner: PHOTOS.mapPhone };
export const INVESTMENT_PHOTOS = { hero: PHOTOS.investmentTeam, banner: PHOTOS.programmaticDesk };

/** Photos shown on each page, for the image sitemap and share cards. */
export function photosForPath(path: string): Photo[] {
  if (path === "/")
    return [
      ...new Set([PHOTOS.ctvFamily, PHOTOS.dubai, PHOTOS.riyadh, PHOTOS.doohBillboard, PHOTOS.socialPhone, PHOTOS.retailShopping, PHOTOS.audioHeadphones, PHOTOS.investmentTeam, PHOTOS.teamMeeting, PHOTOS.timesSquare, ...HOME_GALLERY.map((g) => g.photo)]),
    ];
  if (path === "/targeting") return [TARGETING_PHOTOS.hero, TARGETING_PHOTOS.banner];
  if (path === "/media-investment") return [INVESTMENT_PHOTOS.hero, INVESTMENT_PHOTOS.banner];
  const slug = path.match(/^\/services\/([^/]+)$/)?.[1];
  const s = slug ? SERVICE_PHOTOS[slug] : undefined;
  return s ? [s.banner, s.hero] : [];
}
