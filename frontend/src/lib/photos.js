// Website photos. Files live in /public/photos (already cropped and compressed).
import { allImages, slugOf } from "./packages"

const photo = (name) => `/photos/${name}.webp`

// Package images that are advertising posters (text on the picture). They are shown on the
// trip page as a flyer, never as a card or banner background. A real photo uploaded in the
// admin is always used as it is: nothing needs to change here.
const POSTER_IDS = [
  "pogkeqrytgzo1doeufli", "wa8qvubiukfwhr5jpvxk", "qhf1jcz1yvwegafqxkht", "jfphwittuzmux1xutzlu",
  "ya1vkk609a30s056vvcn", "ifry8ufcysanfrrv4psi", "b8qflmrdhgsptruijv3s", "mmah6zmab2e8q9s5harw",
  "fwk34f44fqxtni2kyzgv", "tzeuwaljejk8jwy0r1gp", "qe3te0q1rixuczsqdfr4", "cd6nklqxkuggm5gaxy8d",
]

// First match wins: checked against the package slug, name and location
const COVERS = [
  [/turtle bay|turtle-bay/, "pool"],
  [/fly to watamu|fly-to-watamu/, "dunes"],
  [/watamu|malindi/, "watamu"],
  [/diani|diany|south coast|mombasa/, "diani"],
  [/naivasha|nakuru/, "naivasha"],
  [/amboseli/, "amboseli"],
  [/salt lick|taita|tsavo|madaraka/, "madaraka"],
  [/tanzania|moshi|arusha|kilimanjaro|serengeti/, "tanzania"],
  [/malaysia/, "malaysia"],
  [/egypt|israel/, "egypt"],
  [/dubai/, "dubai"],
  [/mara/, "lioness-cruiser"],
]

export function isPoster(url) {
  return POSTER_IDS.some((id) => String(url).includes(id))
}

/** A clean photo for cards and banners. */
export function coverPhoto(pkg) {
  const own = allImages(pkg).find((src) => !isPoster(src) && !src.includes("placeholder"))
  if (own) return own
  const text = `${slugOf(pkg)} ${pkg?.name || ""} ${pkg?.location || ""}`.toLowerCase()
  return photo(COVERS.find(([re]) => re.test(text))?.[1] || "elephants")
}

/** Ask Cloudinary for a resized, compressed copy. Other URLs are returned unchanged. */
export function sized(src, width = 800) {
  const url = String(src || "")
  if (!/res\.cloudinary\.com\/.+\/image\/upload\/v\d+\//.test(url)) return url
  return url.replace("/image/upload/", `/image/upload/f_auto,q_auto,c_limit,w_${width}/`)
}
