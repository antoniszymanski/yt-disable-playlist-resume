let state: "pending" | "waiting" | "resetting" | "done" = "pending"
let oldMuted = false

function withVideo(handler: (video: HTMLVideoElement) => void) {
	return (ev: Event) => {
		if (!(ev.target instanceof HTMLVideoElement)) {
			return
		}
		const url = new URL(location.href)
		if (url.pathname !== "/watch" || !url.searchParams.has("list")) {
			return
		}
		handler(ev.target)
	}
}

function onLoadedMetadata() {
	state = "pending"
}

function onSeeking(video: HTMLVideoElement) {
	if (state !== "pending" || video.currentTime <= 0.5) {
		return
	}
	state = "waiting"
	oldMuted = video.muted
	video.muted = true
}

function onSeeked(video: HTMLVideoElement) {
	if (state === "waiting") {
		state = "resetting"
		video.currentTime = 0
	} else if (state === "resetting") {
		state = "done"
		video.muted = oldMuted
	}
}

function onPlaying() {
	if (state === "pending") {
		state = "done"
	}
}

document.addEventListener("loadedmetadata", withVideo(onLoadedMetadata), true)
document.addEventListener("seeking", withVideo(onSeeking), true)
document.addEventListener("seeked", withVideo(onSeeked), true)
document.addEventListener("playing", withVideo(onPlaying), true)
