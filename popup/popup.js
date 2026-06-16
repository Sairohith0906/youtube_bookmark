chrome.tabs.query(
    { active: true, currentWindow: true },
    (tabs) => {

        if (!tabs.length) return;

        const currentUrl = tabs[0].url;

        chrome.storage.local.get(
            ["youtube_bookmarks"],
            (result) => {

                const youtube_bookmarks =
                    result.youtube_bookmarks || [];

                const currentVideo =
                    youtube_bookmarks.find(
                        b => b.url === currentUrl
                    );

                if (!currentVideo) {
                    console.log(
                        "No bookmarks found for this video"
                    );

                    document.body.innerHTML =
                        "<h3>No bookmarks found</h3>";

                    return;
                }

                console.log(currentVideo);

                const container =
                    document.getElementById(
                        "bookmarks"
                    );

                if (!container) return;

                container.innerHTML = "";

                currentVideo.timestamps.sort((a,b)=>a-b).forEach(
                    (timestamp, index) => {

                        const item =
                            document.createElement(
                                "div"
                            );
                        item.classList.add("eachBookmark");

                        const goButton = document.createElement(
                            "button"
                        );
                        goButton.innerText = "Go";
                        goButton.classList.add("go");
                        goButton.addEventListener("click",()=>{
                            goToTimestamp(timestamp);
                        });
                        const delButton = document.createElement(
                            "button"
                        );

                        delButton.innerText= "Del";
                        delButton.classList.add("del");
                        delButton.addEventListener("click",()=>{
                            DeleteTimestamp(timestamp);
                        });


                        item.textContent =
                            `Bookmark ${
                                index + 1
                            } : ${formatTime(timestamp)}`;

                        item.appendChild(goButton);
                        item.appendChild(delButton);

                        container.appendChild(
                            item
                        );
                                            }
                );
            }
        );
    }
);


function formatTime(seconds) {

    const mins = Math.floor(seconds / 60);

    const secs = Math.floor(seconds % 60);

    return `${mins}:${secs.toString().padStart(2, "0")}`;
}

function goToTimestamp(timestamp) {

    chrome.tabs.query(
        { active: true, currentWindow: true },
        (tabs) => {

            chrome.scripting.executeScript({
                target: {
                    tabId: tabs[0].id
                },
                func: (time) => {
                    const video =
                        document.querySelector("video");

                    if (video) {
                        video.currentTime = time;
                    }
                },
                args: [timestamp]
            });
        }
    );
}

function DeleteTimestamp(timestamp){

    chrome.tabs.query(
        { active: true, currentWindow: true },
        (tabs) => {

            const currentUrl = tabs[0].url;

            chrome.storage.local.get(
                ["youtube_bookmarks"],
                (result) => {

                    let youtube_bookmarks =
                        result.youtube_bookmarks || [];

                    const currentVideo =
                        youtube_bookmarks.find(
                            b => b.url === currentUrl
                        );

                    if (!currentVideo) return;

                    currentVideo.timestamps =
                        currentVideo.timestamps.filter(
                            t => t !== timestamp
                        );

                    // Remove video entry if no timestamps left
                    if (
                        currentVideo.timestamps.length === 0
                    ) {
                        youtube_bookmarks =
                            youtube_bookmarks.filter(
                                b => b.url !== currentUrl
                            );
                    }

                    chrome.storage.local.set(
                        { youtube_bookmarks },
                        () => {

                            chrome.tabs.sendMessage(
                                tabs[0].id,
                                {
                                    action: "refreshMarkers"
                                }
                            );

                            location.reload();
                        }
                    );
                }
            );
        }
    );
}
