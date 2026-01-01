const taskData = {
  taskTitle: "Explore DeepTech Mindset",
  assets: [
    {
      assetTitle: "Understanding DTthon",
      description: "DTthon is an abstract version of a Google Form to assess thinking."
    },
    {
      assetTitle: "Asset Formats",
      description: "Articles, videos, quizzes, reflections, and DT assets."
    }
  ]
};

document.getElementById("taskTitle").innerText = taskData.taskTitle;

function createAsset(asset) {
  const assetDiv = document.createElement("div");
  assetDiv.className = "asset";

  assetDiv.innerHTML = `
    <div class="asset-header">
      <span>${asset.assetTitle}</span>
      <span>▼</span>
    </div>
    <div class="asset-description">
      ${asset.description}
    </div>
  `;

  const header = assetDiv.querySelector(".asset-header");
  const description = assetDiv.querySelector(".asset-description");

  header.addEventListener("click", () => {
    description.style.display =
      description.style.display === "block" ? "none" : "block";
  });

  return assetDiv;
}
const container = document.getElementById("assetContainer");

taskData.assets.forEach(asset => {
  container.appendChild(createAsset(asset));
});
