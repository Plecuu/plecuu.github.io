// This script will create new elements, one of which includes the Video embed required for the project, and the other elements which fulfill the image requirement.

let sources = {
    ["Library Of Roblox Glitches"]: {
        ["link"]: "https://docs.google.com/spreadsheets/d/1SgPX5LKUzkciclyUVyC-FSd7ozAwC5sbpxv7wuoNQpQ/edit?gid=445517018#gid=445517018",
        ["description"]: "The longest list of documented Roblox Glitches, and it even includes links to videos about the glitches as well.",
        ["image"]: "Library of Roblox Glitches.png"
    },
    ["R6 Raycasts"]: {
      ["link"]: "https://docs.google.com/document/d/1T5yEkuLfyJRw91uydqWzarZCjlCNBpy6TxL0S3Dgalg/edit?tab=t.0#heading=h.lg5abrh5bx6t",
  
      ["image"]: "R6casts.png"
    },
    ["Top Obbies List"]: {
        ["link"]: "https://docs.google.com/spreadsheets/d/1F5v4nUAJratuP_358MIXofZPbDmMWKBL7XbWHLhJyTM/edit?gid=0#gid=0",
        ["image"]: "Top Obbies List.png"
    },
    ["Top Jumps List"]: {
        ["link"]: "https://docs.google.com/spreadsheets/d/1zFmGHimWQTWaulNOiTPrPKouekZ71QKJ5z2m2kTzQWc/edit?gid=0#gid=0",
        ["image"]: "Top Jumps List.png"
    },
  ["Eternal Towers of Hell"]: {
    ["link"]: "https://www.roblox.com/games/8562822414/Eternal-Towers-of-Hell",
    ["description"]: "The best place for beginner Obbyists to improve consistency!",
    ["image"]: "EToH.png"
  },
  //   ["Right Side Gameplay Guide"]: { //Filler?
  //     ["link"]: "https://www.youtube.com/watch?v=3eR06PTuwcw",
  //     ["video"]: `<iframe width="560" height="315" src="https://www.youtube-nocookie.com/embed/3eR06PTuwcw?si=_tqzRj8dPBb1kEQG" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`,
  //     ["image"]: "Right Side.png"
  //   },
    ["Top Wallhopping Website"]: {
      ["link"]: "https://pcoelw.github.io/ttwl/index.html#pc",
      ["description"]: "This website includes the Top Wallhop List with a leaderboard and progression packs.",
      ["image"]: "topWallhops.png"
    },
    ["Roblox: Advanced Physics Solver Article"]: {
      ["link"]: "https://about.roblox.com/newsroom/2020/08/improving-simulation-performance-advanced-physics-solver",
      ["description"]: "[For SC+ Players] Roblox's official explanation on their Physics Solver",
      ["image"]: "Physics Solver.png"
    },
    ["Roblox: Motion of Spinning Bodies Article"]: {
        ["link"]: "https://about.roblox.com/newsroom/2020/12/motion-of-spinning-bodies",
        ["description"]: "[For SC+ Players] Roblox dives deeper into the physics engine, with the calculations for Rotating Rigidbodies (See Roblox's Advanced Physics Solver Article before reading this article). If you understand this, I don't so any explanations would be extremely appreciated to help me make better videos. ♥️",
        ["image"]: "Spinning Bodies.png"
    }
};

sourceDiv = document.getElementById("sources");
function summonSource(source) {
    data = sources[source];
    console.log(data);

    var newSource = document.createElement("details");
    newSource.classList.add("source");

    title = document.createElement("summary");
    title.textContent = source;
    title.classList.add("sourceTitle");
    newSource.appendChild(title);
    
    area = document.createElement("div");
    area.classList.add("sourceArea");
    newSource.appendChild(area);

    if ("image" in data) {
        newSource.style.backgroundImage = "url('" + "Images/" + data["image"] + "')";
    }

    
    if ("description" in data) {
        description = document.createElement("p");
        description.textContent = data["description"];
        description.classList.add("sourceDesc");
        area.appendChild(description);
    }

    if ("video" in data) {
        const parser = new DOMParser();
        const doc = parser.parseFromString(data["video"], 'text/html');
        const video = doc.body.firstChild;
        area.appendChild(video);

    }

    link = document.createElement("a");
    link.textContent = "Open source";
    link.href = data["link"];
    link.target = "_blank"
    link.classList.add("sourceLink");
    area.appendChild(link);

    
    br = document.createElement("br");
    br.fontSize = "10%";
    newSource.appendChild(br);
    
    sourceDiv.appendChild(newSource);
}

searchBar = document.getElementById("search");
function search() {
    searchTerm = searchBar.value.toLowerCase();
    console.log(searchTerm);
    clearAll(sourceDiv);
    for (const [title, data] of Object.entries(sources)) {
        if (title.toLowerCase().includes(searchTerm)) {
            summonSource(title);

        }
    }
}

function clearAll(element) {
    while(element.firstChild) element.removeChild(element.lastChild);
}

for (const [title, data] of Object.entries(sources)) {
    summonSource(title);
}