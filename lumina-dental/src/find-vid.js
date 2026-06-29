import https from "https";
https.get("https://html.duckduckgo.com/html/?q=site:pixabay.com/videos/+dentist", (res) => {
  let data = "";
  res.on("data", chunk => data += chunk);
  res.on("end", () => {
    const urls = data.match(/https:\/\/pixabay\.com\/videos\/[a-zA-Z0-9-]+\/[^"']+/g);
    console.log(urls ? urls : "not found");
  });
});
