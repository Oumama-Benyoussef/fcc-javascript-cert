/* =============================================================
 * Playlist Remix Engine — freeCodeCamp Lab
 * -------------------------------------------------------------
 *⚠️ NOTICE: Built with LLM assistance.
 *
 * I wrote an initial version of this solution , then used
 * a Large Language Model (LLM) to review and correct it —
 * fixing edge cases, improving accuracy, and polishing the
 * logic. I understand the final code, have reviewed every
 * change.
 *
 * Pipeline: flatten -> score -> dedupe -> enforce quota -> schedule
 * ============================================================= */




const playlists = [
    [
      {
        trackId: "trk101",
        artist: "Velvet Comet",
        title: "Crimson Afterglow",
        votes: 5,
        bpm: 122
      },
      {
        trackId: "trk102",
        artist: "Neon Harbor",
        title: "Static Horizon",
        votes: 2,
        bpm: 108
      },
      {
        trackId: "trk103",
        artist: "Lunar Arcade",
        title: "Midnight Frequency",
        votes: 4,
        bpm: 128
      }
    ],
    [
      {
        trackId: "trk201",
        artist: "Solar Echo",
        title: "Glass Skyline",
        votes: 3,
        bpm: 115
      },
      {
        trackId: "trk202",
        artist: "Velvet Comet",
        title: "Satellite Hearts",
        votes: 6,
        bpm: 124
      }
    ]
  ];
  
  

/* Creates a shallow copy of a track object, preserving `source` and `score` if they are present. Used so none of the pipeline steps mutate inputs.*/
function cloneTrack(track) {
  const copy = {
    trackId: track.trackId,
    artist: track.artist,
    title: track.title,
    votes: track.votes,
    bpm: track.bpm
  };

  if (Array.isArray(track.source)) {
    copy.source = [track.source[0], track.source[1]];
  }

  if (typeof track.score === "number") {
    copy.score = track.score;
  }

  return copy;
}

/* =============================================================
 Main pipeline Functions
 =============================================================*/

// Flattens an array of playlists into a single array of track objects,
// adding a `source` property [playlistIndex, trackIndex] to each track.
// Returns an empty array if the input is not an array.
function flattenPlaylists(arr) {
  if (!Array.isArray(arr)) {
    return [];
  }

  const flattened = [];

  // Loop over playlists, then over tracks inside each playlist.
  for (let i = 0; i < arr.length; i++) {
    const playlist = arr[i];
    for (let j = 0; j < playlist.length; j++) {
      const track = cloneTrack(playlist[j]);
      track.source = [i, j]; // where the track originated
      flattened.push(track);
    }
  }

  return flattened;
}

// Adds a `score` property to every track using:
//   votes * 10 - Math.abs(bpm - 120)
// Returns an empty array if the input is not an array.
function scoreTracks(tracks) {
  if (!Array.isArray(tracks)) {
    return [];
  }

  const scored = [];

  for (let i = 0; i < tracks.length; i++) {
    const track = cloneTrack(tracks[i]);
    track.score = track.votes * 10 - Math.abs(track.bpm - 120);
    scored.push(track);
  }

  return scored;
}

// Removes tracks with duplicate `trackId` values, keeping only the first
// occurrence of each. Returns an empty array if the input is not an array.
function dedupeTracks(tracks) {
  if (!Array.isArray(tracks)) {
    return [];
  }

  const seenIds = []; //  holding the ids we've already kept
  const deduped = [];

  for (let i = 0; i < tracks.length; i++) {
    const track = tracks[i];
    const id = track.trackId;

    // check whether this id is already in seenIds.
    let alreadySeen = false;
    for (let k = 0; k < seenIds.length; k++) {
      if (seenIds[k] === id) {
        alreadySeen = true;
        break; // stop searching as soon as we find a match
      }
    }

    // If it's a new id, keep the track and remember the id.
    if (!alreadySeen) {
      seenIds.push(id);
      deduped.push({ ...track });
    }
  }

  return deduped;
}

// Limits how many tracks each artist can contribute to `maxPerArtist`,
// keeping the earliest occurrences. Returns an empty array on invalid input.
function enforceArtistQuota(tracks, maxPerArtist) {
  if (!Array.isArray(tracks)) {
    return [];
  }

  if (typeof maxPerArtist !== "number" || maxPerArtist < 0) {
    return [];
  }

  const seenArtists = []; // artist names we've encountered
  const artistCounts = []; // parallel array: how many of each we've kept
  const allowed = [];

  for (let i = 0; i < tracks.length; i++) {
    const track = tracks[i];
    const artist = track.artist;

    // Inner loop: find this artist's position in seenArtists.
    let artistIndex = -1;
    for (let k = 0; k < seenArtists.length; k++) {
      if (seenArtists[k] === artist) {
        artistIndex = k;
        break; // found it — stop searching
      }
    }

    // If we haven't seen this artist yet, register them with count 0.
    if (artistIndex === -1) {
      seenArtists.push(artist);
      artistCounts.push(0);
      artistIndex = seenArtists.length - 1;
    }

    // Keep the track only if this artist hasn't hit the quota yet.
    const currentCount = artistCounts[artistIndex];
    if (currentCount < maxPerArtist) {
      artistCounts[artistIndex] = currentCount + 1;
      allowed.push({ ...track });
    }
  }

  return allowed;
}

function buildSchedule(tracks) {
  if (!Array.isArray(tracks)) {
    return [];
  }

  const schedule = [];

  for (let i = 0; i < tracks.length; i++) {
    schedule.push({
      slot: i + 1,
      trackId: tracks[i].trackId
    });
  }

  return schedule;
}


// Full pipeline: flatten -> score -> dedupe -> enforce quota -> build schedule.
function remixPlaylist(playlists, maxPerArtist) {
  const flattened = flattenPlaylists(playlists);
  const scored    = scoreTracks(flattened);
  const deduped   = dedupeTracks(scored);
  const filtered  = enforceArtistQuota(deduped, maxPerArtist);
  return buildSchedule(filtered);
}



