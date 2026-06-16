function marks() {

    chrome.storage.local.get(
        ["youtube_bookmarks"],
        (result) => {

            const currentVideo =
                result.youtube_bookmarks?.find(
                    b => b.url === location.href
                );

            document
                .querySelectorAll(".mark")
                .forEach(marker => marker.remove());

            if (!currentVideo) return;

            const playBar = document.querySelector(
                ".ytp-timed-markers-container"
            );

            if (!playBar) return;

            currentVideo.timestamps.forEach(
                timestamp => {

                    const marker =
                        document.createElement("div");

                    marker.classList.add("mark");

                    const percentage =
                        (timestamp /
                            currentVideo.duration) *
                        100;

                    marker.style.left =
                        `${percentage}%`;

                    playBar.appendChild(marker);
                }
            );
        }
    );
}

function bookmark() {

    const video = document.querySelector("video");

    if (!video) return;

    const bookmark = {
        title: document.title,
        url: location.href,
        currentTime: video.currentTime,
        duration: video.duration
    };

    chrome.storage.local.get(
        ["youtube_bookmarks"],
        (result) => {

            let youtube_bookmarks =
                result.youtube_bookmarks || [];

            const existing =
                youtube_bookmarks.find(
                    b => b.url === bookmark.url
                );

            if (existing) {

                existing.duration =
                    bookmark.duration;

                existing.timestamps.push(
                    bookmark.currentTime
                );

            } else {

                youtube_bookmarks.push({
                    title: bookmark.title,
                    url: bookmark.url,
                    duration: bookmark.duration,
                    timestamps: [
                        bookmark.currentTime
                    ]
                });
            }

            chrome.storage.local.set(
                { youtube_bookmarks },
                () => {
                    marks();
                }
            );
        }
    );
}

function initializeBookmarkButton() {

    const controls = document.querySelector(
        ".ytp-right-controls"
    );

    if (!controls) return;

    if (
        document.querySelector(
            ".bookmark-container"
        )
    ) return;

    const button =
        document.createElement("button");

    button.classList.add(
        "ytp-button",
        "bookmark-container"
    );

    button.title = "Add Bookmark";

    button.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg"
             width="20"
             height="20"
             fill="currentColor"
             class="bookmark-btn"
             viewBox="0 0 16 16">
            <path d="M2 2v13.5a.5.5 0 0 0 .74.439L8 13.069l5.26 2.87A.5.5 0 0 0 14 15.5V2a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2"/>
        </svg>
    `;

    button.addEventListener(
        "click",
        bookmark
    );

    controls.prepend(button);
}

chrome.runtime.onMessage.addListener(
    (message) => {

        if (
            message.action ===
            "refreshMarkers"
        ) {
            marks();
        }
    }
);

function initialize() {

    const controls =
        document.querySelector(
            ".ytp-right-controls"
        );

    const playBar =
        document.querySelector(
            ".ytp-timed-markers-container"
        );

    const video =
        document.querySelector("video");

    if (
        controls &&
        playBar &&
        video
    ) {
        initializeBookmarkButton();
        marks();
        return true;
    }

    return false;
}

const interval = setInterval(() => {

    if (initialize()) {
        clearInterval(interval);
    }

}, 1000);
