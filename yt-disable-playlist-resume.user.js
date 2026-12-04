// ==UserScript==
// @name         YouTube Disable Playlist Resume
// @namespace    antoniszymanski
// @version      1.0.0
// @author       Antoni Szymański
// @description  A userscript that prevents YouTube from resuming videos at their previously saved positions in playlists
// @license      MPL-2.0
// @homepageURL  https://github.com/antoniszymanski/yt-disable-playlist-resume
// @source       https://github.com/antoniszymanski/yt-disable-playlist-resume
// @match        https://www.youtube.com/*
// ==/UserScript==

(function() {
	"use strict";
	var state = "pending";
	var oldMuted = false;
	function withVideo(handler) {
		return (ev) => {
			if (!(ev.target instanceof HTMLVideoElement)) return;
			const url = new URL(location.href);
			if (url.pathname !== "/watch" || !url.searchParams.has("list")) return;
			handler(ev.target);
		};
	}
	function onLoadedMetadata() {
		state = "pending";
	}
	function onSeeking(video) {
		if (state !== "pending" || video.currentTime <= .5) return;
		state = "waiting";
		oldMuted = video.muted;
		video.muted = true;
	}
	function onSeeked(video) {
		if (state === "waiting") {
			state = "resetting";
			video.currentTime = 0;
		} else if (state === "resetting") {
			state = "done";
			video.muted = oldMuted;
		}
	}
	function onPlaying() {
		if (state === "pending") state = "done";
	}
	document.addEventListener("loadedmetadata", withVideo(onLoadedMetadata), true);
	document.addEventListener("seeking", withVideo(onSeeking), true);
	document.addEventListener("seeked", withVideo(onSeeked), true);
	document.addEventListener("playing", withVideo(onPlaying), true);
})();
